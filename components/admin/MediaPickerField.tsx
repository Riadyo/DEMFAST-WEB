
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type MediaAsset = {
  id: string;
  file_name: string;
  storage_path: string;
  mime_type: string;
  alt_text: string;
};

type MediaPickerFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function MediaPickerField({
  value,
  onChange,
}: MediaPickerFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    let active = true;

    async function loadMedia() {
      setLoading(true);
      setError("");

      const supabase = createClient();

      const { data, error: queryError } = await supabase
        .from("media_assets")
        .select("id,file_name,storage_path,mime_type,alt_text")
        .like("mime_type", "image/%")
        .order("created_at", { ascending: false });

      if (!active) return;

      if (queryError) {
        setError("Impossible de charger la médiathèque.");
      } else {
        setAssets((data ?? []) as MediaAsset[]);
      }

      setLoading(false);
    }

    void loadMedia();

    return () => {
      active = false;
    };
  }, [isOpen]);

  const supabase = createClient();

  const filteredAssets = assets.filter((asset) =>
    `${asset.file_name} ${asset.alt_text}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function getUrl(path: string) {
    return supabase.storage.from("cms-media").getPublicUrl(path).data
      .publicUrl;
  }

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          style={{
            padding: "8px 12px",
            border: "1px solid #9e9b97",
            borderRadius: 6,
            background: "#f5f4f2",
            cursor: "pointer",
          }}
        >
          Choisir dans la médiathèque
        </button>

        {value && (
          <span
            style={{
              fontSize: 12,
              color: "#666",
              overflowWrap: "anywhere",
            }}
          >
            Image sélectionnée
          </span>
        )}
      </div>

      <input
        type="text"
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder="/images/... ou URL de l'image"
        aria-label="Chemin ou URL de l'image"
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: 8,
          border: "1px solid #cbd0df",
          borderRadius: 6,
        }}
      />

      {value && (
        <img
          src={value}
          alt="Aperçu de l'image sélectionnée"
          style={{
            maxWidth: "100%",
            maxHeight: 140,
            objectFit: "contain",
            objectPosition: "left",
          }}
        />
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Choisir une image"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            background: "rgba(0,0,0,.65)",
            display: "grid",
            placeItems: "center",
            padding: 20,
          }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          <div
            style={{
              width: "min(900px, 100%)",
              maxHeight: "85vh",
              overflow: "auto",
              background: "#fff",
              color: "#222",
              borderRadius: 10,
              padding: 20,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <h2 style={{ margin: 0, fontSize: 20 }}>
                Choisir une image
              </h2>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Fermer"
              >
                Fermer
              </button>
            </div>

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher une image..."
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: 10,
                marginBottom: 16,
              }}
            />

            {loading && <p>Chargement des images...</p>}
            {error && <p role="alert">{error}</p>}

            {!loading && !error && filteredAssets.length === 0 && (
              <p>Aucune image trouvée dans la médiathèque.</p>
            )}

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fill, minmax(150px, 1fr))",
                gap: 12,
              }}
            >
              {filteredAssets.map((asset) => {
                const url = getUrl(asset.storage_path);

                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => {
                      onChange(url);
                      setIsOpen(false);
                    }}
                    style={{
                      border: "1px solid #ddd",
                      borderRadius: 8,
                      padding: 8,
                      background: "#fff",
                      color: "#222",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <img
                      src={url}
                      alt={asset.alt_text || asset.file_name}
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: 110,
                        objectFit: "contain",
                        background: "#f3f3f3",
                      }}
                    />
                    <span
                      style={{
                        display: "block",
                        marginTop: 6,
                        fontSize: 12,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {asset.file_name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
