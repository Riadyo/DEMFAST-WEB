
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type MediaAsset = {
  id: string;
  file_name: string;
  storage_path: string;
  mime_type: string;
  size_bytes: number;
  alt_text: string;
  created_at: string;
};

const BUCKET = "cms-media";

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "video/mp4",
  "video/webm",
];

const MAX_FILE_SIZE = 50 * 1024 * 1024;

export default function MediaClient() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedAsset, setSelectedAsset] = useState<MediaAsset | null>(null);
  const [altText, setAltText] = useState("");

  const supabase = createClient();

  async function loadAssets() {
    setLoading(true);
    setError("");

    const { data, error: queryError } = await supabase
      .from("media_assets")
      .select(
        "id,file_name,storage_path,mime_type,size_bytes,alt_text,created_at"
      )
      .order("created_at", { ascending: false });

    if (queryError) {
      setError("Impossible de charger la médiathèque.");
      setAssets([]);
    } else {
      setAssets((data ?? []) as MediaAsset[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    void loadAssets();
  }, []);

  function getPublicUrl(path: string) {
    return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  }

  function formatSize(bytes: number) {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(0)} Ko`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
  }

  function safeFileName(name: string) {
    const parts = name.split(".");
    const extension = parts.length > 1 ? parts.pop() : "";
    const baseName = parts
      .join(".")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase();

    return `${baseName || "fichier"}.${extension?.toLowerCase() || "bin"}`;
  }

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);

    event.target.value = "";

    if (files.length === 0) return;

    setError("");
    setMessage("");
    setUploading(true);

    let successCount = 0;
    const failures: string[] = [];

    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        failures.push(`${file.name} : format non autorisé.`);
        continue;
      }

      if (file.size === 0 || file.size > MAX_FILE_SIZE) {
        failures.push(`${file.name} : taille invalide (maximum 50 Mo).`);
        continue;
      }

      const storagePath = `${new Date().getFullYear()}/${String(
        new Date().getMonth() + 1
      ).padStart(2, "0")}/${crypto.randomUUID()}-${safeFileName(file.name)}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(storagePath, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) {
        failures.push(`${file.name} : échec de l'envoi.`);
        continue;
      }

      const { error: insertError } = await supabase
        .from("media_assets")
        .insert({
          file_name: file.name,
          storage_path: storagePath,
          mime_type: file.type,
          size_bytes: file.size,
          alt_text: "",
        });

      if (insertError) {
        await supabase.storage.from(BUCKET).remove([storagePath]);
        failures.push(`${file.name} : ${insertError.message}`);
        continue;
      }

      successCount++;
    }

    setUploading(false);

    if (successCount > 0) {
      setMessage(
        `${successCount} fichier(s) ajouté(s) à la médiathèque.`
      );
      await loadAssets();
    }

    if (failures.length > 0) {
      setError(failures.join(" "));
    }
  }

  async function saveAltText() {
    if (!selectedAsset) return;

    setError("");
    setMessage("");

    const { error: updateError } = await supabase
      .from("media_assets")
      .update({
        alt_text: altText,
        updated_at: new Date().toISOString(),
      })
      .eq("id", selectedAsset.id);

    if (updateError) {
      setError("Impossible d'enregistrer le texte alternatif.");
      return;
    }

    setSelectedAsset(null);
    setMessage("Texte alternatif enregistré.");
    await loadAssets();
  }

  async function deleteAsset(asset: MediaAsset) {
    const confirmed = window.confirm(
      `Supprimer définitivement « ${asset.file_name} » ?`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    // Vérifier toutes les pages du CMS avant toute suppression.
    const { data: pages, error: pagesError } = await supabase
      .from("cms_pages")
      .select("slug,title,data");

    if (pagesError || !pages) {
      setError(
        "Impossible de vérifier si ce fichier est utilisé. Suppression annulée."
      );
      return;
    }

    const publicUrl = getPublicUrl(asset.storage_path);

    const referencingPage = pages.find((page) => {
      const pageContent = JSON.stringify(page.data ?? {});

      return (
        pageContent.includes(publicUrl) ||
        pageContent.includes(asset.storage_path)
      );
    });

    if (referencingPage) {
      setError(
        `Suppression impossible : ce fichier est utilisé sur la page « ${referencingPage.title} » (${referencingPage.slug}).`
      );
      return;
    }

    const { error: storageError } = await supabase.storage
      .from(BUCKET)
      .remove([asset.storage_path]);

    if (storageError) {
      setError("Impossible de supprimer le fichier du stockage.");
      return;
    }

    const { error: deleteError } = await supabase
      .from("media_assets")
      .delete()
      .eq("id", asset.id);

    if (deleteError) {
      setError(
        "Le fichier a été supprimé du stockage, mais ses informations n'ont pas pu être supprimées."
      );
      await loadAssets();
      return;
    }

    if (selectedAsset?.id === asset.id) {
      setSelectedAsset(null);
    }

    setMessage("Fichier supprimé.");
    await loadAssets();
  }

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch = `${asset.file_name} ${asset.alt_text}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const isImage = asset.mime_type.startsWith("image/");
    const matchesFilter =
      filter === "all" ||
      (filter === "images" && isImage) ||
      (filter === "videos" && !isImage);

    return matchesSearch && matchesFilter;
  });

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f5f6fa",
        color: "#20243a",
        padding: "32px 20px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 28,
          }}
        >
          <div>
            <p style={{ color: "#2a3890", fontWeight: 700, margin: 0 }}>
              DEMFAST — ADMINISTRATION
            </p>
            <h1 style={{ fontSize: 30, margin: "8px 0" }}>
              Médiathèque
            </h1>
            <p style={{ color: "#687086", margin: 0 }}>
              Gérez les images et les vidéos de votre site.
            </p>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href="/admin/editor" style={linkStyle}>
              Retour à l'éditeur
            </a>

            <label style={uploadButtonStyle}>
              {uploading ? "Envoi en cours..." : "＋ Ajouter des fichiers"}
              <input
                type="file"
                accept={ALLOWED_TYPES.join(",")}
                multiple
                disabled={uploading}
                onChange={handleUpload}
                style={{ display: "none" }}
              />
            </label>
          </div>
        </header>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
            gap: 12,
            marginBottom: 24,
          }}
        >
          <StatCard label="Tous les fichiers" value={assets.length} />
          <StatCard
            label="Images"
            value={assets.filter((asset) => asset.mime_type.startsWith("image/")).length}
          />
          <StatCard
            label="Vidéos"
            value={assets.filter((asset) => asset.mime_type.startsWith("video/")).length}
          />
        </section>

        <section
          style={{
            background: "#fff",
            border: "1px solid #e2e5ed",
            borderRadius: 12,
            padding: 18,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher un fichier..."
              style={searchStyle}
            />

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              style={selectStyle}
            >
              <option value="all">Tous les fichiers</option>
              <option value="images">Images</option>
              <option value="videos">Vidéos</option>
            </select>
          </div>
        </section>

        {message && (
          <p style={successStyle} role="status">
            {message}
          </p>
        )}

        {error && (
          <p style={errorStyle} role="alert">
            {error}
          </p>
        )}

        {uploading && (
          <p style={{ color: "#2a3890", fontWeight: 600 }}>
            Envoi des fichiers vers Supabase...
          </p>
        )}

        {loading ? (
          <p>Chargement de la médiathèque...</p>
        ) : filteredAssets.length === 0 ? (
          <section style={emptyStyle}>
            <div style={{ fontSize: 42, marginBottom: 12 }}>▧</div>
            <h2 style={{ margin: "0 0 8px" }}>
              {assets.length === 0
                ? "Votre médiathèque est vide"
                : "Aucun fichier trouvé"}
            </h2>
            <p style={{ color: "#687086", margin: "0 0 18px" }}>
              {assets.length === 0
                ? "Ajoutez vos premières images ou vidéos depuis votre ordinateur."
                : "Essayez une autre recherche ou un autre filtre."}
            </p>
            {assets.length === 0 && (
              <label style={uploadButtonStyle}>
                Ajouter mon premier fichier
                <input
                  type="file"
                  accept={ALLOWED_TYPES.join(",")}
                  multiple
                  disabled={uploading}
                  onChange={handleUpload}
                  style={{ display: "none" }}
                />
              </label>
            )}
          </section>
        ) : (
          <section
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
              gap: 18,
            }}
          >
            {filteredAssets.map((asset) => {
              const url = getPublicUrl(asset.storage_path);
              const isImage = asset.mime_type.startsWith("image/");

              return (
                <article key={asset.id} style={assetCardStyle}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAsset(asset);
                      setAltText(asset.alt_text);
                    }}
                    style={{
                      display: "block",
                      width: "100%",
                      padding: 0,
                      border: 0,
                      background: "#f0f1f5",
                      cursor: "pointer",
                    }}
                    aria-label={`Voir les détails de ${asset.file_name}`}
                  >
                    {isImage ? (
                      <img
                        src={url}
                        alt={asset.alt_text || asset.file_name}
                        loading="lazy"
                        style={previewStyle}
                      />
                    ) : (
                      <video
                        src={url}
                        style={previewStyle}
                        muted
                        preload="metadata"
                      />
                    )}
                  </button>

                  <div style={{ padding: 12 }}>
                    <strong
                      style={{
                        display: "block",
                        fontSize: 13,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {asset.file_name}
                    </strong>
                    <p style={{ color: "#687086", fontSize: 12, margin: "6px 0" }}>
                      {isImage ? "Image" : "Vidéo"} · {formatSize(asset.size_bytes)}
                    </p>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAsset(asset);
                          setAltText(asset.alt_text);
                        }}
                        style={smallButtonStyle}
                      >
                        Détails
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteAsset(asset)}
                        style={deleteButtonStyle}
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {selectedAsset && (
          <div style={modalOverlayStyle}>
            <section
              role="dialog"
              aria-modal="true"
              aria-label="Détails du fichier"
              style={modalStyle}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 12,
                  alignItems: "center",
                }}
              >
                <h2 style={{ margin: 0 }}>Détails du fichier</h2>
                <button
                  type="button"
                  onClick={() => setSelectedAsset(null)}
                  style={smallButtonStyle}
                >
                  Fermer
                </button>
              </div>

              {selectedAsset.mime_type.startsWith("image/") ? (
                <img
                  src={getPublicUrl(selectedAsset.storage_path)}
                  alt={selectedAsset.alt_text || selectedAsset.file_name}
                  style={{
                    width: "100%",
                    maxHeight: 280,
                    objectFit: "contain",
                    background: "#f0f1f5",
                    borderRadius: 8,
                  }}
                />
              ) : (
                <video
                  src={getPublicUrl(selectedAsset.storage_path)}
                  controls
                  style={{ width: "100%", maxHeight: 280 }}
                />
              )}

              <p style={{ overflowWrap: "anywhere", fontWeight: 600 }}>
                {selectedAsset.file_name}
              </p>

              <p style={{ color: "#687086", fontSize: 13 }}>
                {selectedAsset.mime_type} · {formatSize(selectedAsset.size_bytes)}
              </p>

              <label style={{ display: "grid", gap: 8, fontWeight: 600 }}>
                Texte alternatif (description de l'image)
                <textarea
                  value={altText}
                  onChange={(event) => setAltText(event.target.value)}
                  rows={3}
                  style={searchStyle}
                  placeholder="Décrivez cette image pour l'accessibilité et le référencement..."
                />
              </label>

              <button
                type="button"
                onClick={saveAltText}
                style={uploadButtonStyle}
              >
                Enregistrer les modifications
              </button>

              <button
                type="button"
                onClick={() =>
                  void GenCopy(getPublicUrl(selectedAsset.storage_path))
                }
                style={smallButtonStyle}
              >
                Copier l'URL publique
              </button>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e2e5ed",
        borderRadius: 12,
        padding: 18,
      }}
    >
      <p style={{ color: "#687086", margin: 0, fontSize: 13 }}>{label}</p>
      <strong style={{ fontSize: 26 }}>{value}</strong>
    </div>
  );
}

function GenCopy(value: string) {
  return navigator.clipboard.writeText(value);
}

const linkStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  padding: "10px 14px",
  border: "1px solid #d8dce7",
  borderRadius: 8,
  color: "#20243a",
  textDecoration: "none",
  background: "#fff",
  fontWeight: 600,
};

const uploadButtonStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "11px 16px",
  borderRadius: 8,
  border: 0,
  background: "#2a3890",
  color: "#fff",
  fontWeight: 700,
  cursor: "pointer",
  textDecoration: "none",
};

const searchStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: 11,
  border: "1px solid #d8dce7",
  borderRadius: 8,
  font: "inherit",
};

const selectStyle: React.CSSProperties = {
  padding: 11,
  border: "1px solid #d8dce7",
  borderRadius: 8,
  background: "#fff",
  font: "inherit",
};

const assetCardStyle: React.CSSProperties = {
  background: "#fff",
  border: "1px solid #e2e5ed",
  borderRadius: 12,
  overflow: "hidden",
};

const previewStyle: React.CSSProperties = {
  display: "block",
  width: "100%",
  height: 170,
  objectFit: "contain",
  background: "#f0f1f5",
};

const smallButtonStyle: React.CSSProperties = {
  padding: "8px 10px",
  border: "1px solid #d8dce7",
  borderRadius: 6,
  background: "#fff",
  color: "#20243a",
  cursor: "pointer",
};

const deleteButtonStyle: React.CSSProperties = {
  ...smallButtonStyle,
  color: "#a32626",
  borderColor: "#e5baba",
};

const successStyle: React.CSSProperties = {
  padding: 12,
  background: "#e9f7ef",
  color: "#176b3a",
  borderRadius: 8,
};

const errorStyle: React.CSSProperties = {
  padding: 12,
  background: "#fff0f0",
  color: "#a32626",
  borderRadius: 8,
};

const emptyStyle: React.CSSProperties = {
  textAlign: "center",
  background: "#fff",
  border: "1px dashed #cbd0df",
  borderRadius: 12,
  padding: "60px 20px",
};

const modalOverlayStyle: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 10000,
  background: "rgba(10, 15, 35, .65)",
  display: "grid",
  placeItems: "center",
  padding: 20,
};

const modalStyle: React.CSSProperties = {
  display: "grid",
  gap: 16,
  width: "min(600px, 100%)",
  maxHeight: "90vh",
  overflow: "auto",
  background: "#fff",
  color: "#20243a",
  borderRadius: 12,
  padding: 22,
};
