
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Puck, type Data } from "@puckeditor/core";
import "@puckeditor/core/puck.css";

import { createClient } from "@/lib/supabase/client";
import { aboutData, initialData } from "@/lib/puck/config";
import { formulesData } from "@/lib/puck/formules";
import { contactData } from "@/lib/puck/contact";
import { adminPuckConfig } from "@/lib/puck/admin-config";

import {
  PAGE_SEO_DEFAULTS,
  type CmsPageId,
  type PageSeo,
} from "@/lib/puck/seo";

type PageId = CmsPageId;

const pages: {
  id: PageId;
  label: string;
  path: string;
}[] = [
  { id: "accueil", label: "Accueil", path: "/" },
  { id: "a-propos", label: "À propos", path: "/a-propos" },
  { id: "formules", label: "Formules", path: "/formules" },
  { id: "contact", label: "Contact", path: "/contact" },
];

const defaultPageData: Record<PageId, Data> = {
  accueil: initialData as Data,
  "a-propos": aboutData as Data,
  formules: formulesData,
  contact: contactData,
};

const fieldStyle = {
  width: "100%",
  boxSizing: "border-box" as const,
  padding: "10px 12px",
  border: "1px solid #cbd0df",
  borderRadius: "6px",
  background: "#fff",
  color: "#171a2b",
  fontSize: "14px",
};

const fieldLabelStyle = {
  display: "block",
  marginBottom: "6px",
  color: "#252a3d",
  fontSize: "13px",
  fontWeight: 700 as const,
};

export default function EditorClient() {
  const router = useRouter();

  const [currentPage, setCurrentPage] = useState<PageId>("accueil");
  const [pageData, setPageData] = useState<Record<PageId, Data>>(
    defaultPageData
  );

  const [seoData, setSeoData] = useState<Record<PageId, PageSeo>>({
    ...PAGE_SEO_DEFAULTS,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isSeoSaving, setIsSeoSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [seoPanelOpen, setSeoPanelOpen] = useState(false);

  const [storageMessage, setStorageMessage] = useState(
    "Chargement des pages..."
  );
  const [storageIsError, setStorageIsError] = useState(false);

  const activePage = pages.find((page) => page.id === currentPage)!;
  const activeSeo = seoData[currentPage];

  // Load page content and SEO settings.
  useEffect(() => {
    let isMounted = true;

    async function loadPages() {
      const supabase = createClient();

      const [pagesResult, seoResult] = await Promise.all([
        supabase.from("cms_pages").select("slug, data"),
        supabase
          .from("cms_page_seo")
          .select("slug, title, description, og_image, noindex"),
      ]);

      if (!isMounted) return;

      let hasError = false;
      const messages: string[] = [];

      if (pagesResult.error) {
        hasError = true;
        messages.push(
          `Erreur de chargement du contenu : ${pagesResult.error.message}`
        );
      } else {
        if (pagesResult.data && pagesResult.data.length > 0) {
          setPageData((previous) => {
            const updated: Record<PageId, Data> = { ...previous };

            for (const row of pagesResult.data ?? []) {
              const validPage = pages.some(
                (page) => page.id === row.slug
              );

              if (
                validPage &&
                row.data &&
                typeof row.data === "object"
              ) {
                updated[row.slug as PageId] = row.data as Data;
              }
            }

            return updated;
          });
        }

        messages.push("Contenus chargés");
      }

      if (seoResult.error) {
        hasError = true;
        messages.push(
          `Erreur de chargement SEO : ${seoResult.error.message}`
        );
      } else {
        const updatedSeo: Record<PageId, PageSeo> = {
          ...PAGE_SEO_DEFAULTS,
        };

        for (const row of seoResult.data ?? []) {
          const validPage = pages.some(
            (page) => page.id === row.slug
          );

          if (validPage) {
            const slug = row.slug as PageId;
            const fallback = PAGE_SEO_DEFAULTS[slug];

            updatedSeo[slug] = {
              title: row.title ?? fallback.title,
              description: row.description ?? fallback.description,
              og_image: row.og_image ?? fallback.og_image,
              noindex: row.noindex ?? fallback.noindex,
            };
          }
        }

        setSeoData(updatedSeo);
        messages.push("SEO chargé");
      }

      setStorageIsError(hasError);
      setStorageMessage(messages.join(" · "));
      setIsLoading(false);
    }

    loadPages().catch((error: unknown) => {
      if (!isMounted) return;

      console.error("CMS loading error:", error);
      setStorageMessage("Impossible de charger les données du CMS.");
      setStorageIsError(true);
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  function updatePageData(data: Data) {
    setPageData((previous) => ({
      ...previous,
      [currentPage]: data,
    }));
  }

  function updateSeo<K extends keyof PageSeo>(
    field: K,
    value: PageSeo[K]
  ) {
    setSeoData((previous) => ({
      ...previous,
      [currentPage]: {
        ...previous[currentPage],
        [field]: value,
      },
    }));
  }

  // Save and publish one of the four original system pages.
  async function publishPage(data: Data) {
    const pageToSave = currentPage;
    const pageLabel =
      pages.find((page) => page.id === pageToSave)?.label ??
      pageToSave;

    updatePageData(data);
    setIsSaving(true);
    setStorageIsError(false);
    setStorageMessage("Enregistrement et publication du contenu...");

    try {
      const supabase = createClient();

      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw new Error("Session invalide. Veuillez vous reconnecter.");
      }

      const now = new Date().toISOString();

      const { error } = await supabase
        .from("cms_pages")
        .upsert(
          {
            slug: pageToSave,
            title: pageLabel,
            data,
            status: "published",
            is_system: true,
            published_at: now,
            updated_at: now,
            updated_by: userData.user.id,
          },
          {
            onConflict: "slug",
          }
        );

      if (error) throw error;

      setStorageMessage(
        `La page « ${pageLabel} » a été enregistrée et publiée.`
      );
    } catch (error) {
      console.error("CMS save error:", error);

      setStorageMessage(
        error instanceof Error
          ? `Erreur : ${error.message}`
          : "Erreur lors de l'enregistrement."
      );

      setStorageIsError(true);
    } finally {
      setIsSaving(false);
    }
  }

  // Save SEO settings independently from Puck content.
  async function saveSeo() {
    const pageToSave = currentPage;
    const values = seoData[pageToSave];

    if (!values.title.trim() || !values.description.trim()) {
      setStorageMessage(
        "Le titre SEO et la description sont obligatoires."
      );
      setStorageIsError(true);
      return;
    }

    setIsSeoSaving(true);
    setStorageIsError(false);
    setStorageMessage("Enregistrement des paramètres SEO...");

    try {
      const supabase = createClient();

      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw new Error("Session invalide. Veuillez vous reconnecter.");
      }

      const { error } = await supabase
        .from("cms_page_seo")
        .upsert(
          {
            slug: pageToSave,
            title: values.title.trim(),
            description: values.description.trim(),
            og_image:
              values.og_image.trim() ||
              PAGE_SEO_DEFAULTS[pageToSave].og_image,
            noindex: values.noindex,
            updated_at: new Date().toISOString(),
            updated_by: userData.user.id,
          },
          {
            onConflict: "slug",
          }
        );

      if (error) throw error;

      setStorageMessage(
        `Les paramètres SEO de « ${activePage.label} » ont été enregistrés.`
      );
    } catch (error) {
      console.error("SEO save error:", error);

      setStorageMessage(
        error instanceof Error
          ? `Erreur SEO : ${error.message}`
          : "Erreur lors de l'enregistrement SEO."
      );

      setStorageIsError(true);
    } finally {
      setIsSeoSaving(false);
    }
  }

  async function handleLogout() {
    setLoggingOut(true);
    setStorageIsError(false);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      router.replace("/admin/login");
      router.refresh();
    } catch (error) {
      setStorageMessage(
        error instanceof Error
          ? error.message
          : "La déconnexion a échoué."
      );

      setStorageIsError(true);
      setLoggingOut(false);
    }
  }

  return (
    <div
      style={{
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#fff",
      }}
    >
      <header
        style={{
          minHeight: "64px",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          padding: "10px 24px",
          borderBottom: "1px solid #d9dce5",
          background: "#fff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div>
          <strong style={{ color: "#2a3890", fontSize: "17px" }}>
            DEMFAST CMS
          </strong>

          <div
            style={{
              color: storageIsError ? "#b42318" : "#69708a",
              fontSize: "12px",
              marginTop: "4px",
            }}
            role="status"
            aria-live="polite"
          >
            {storageMessage}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "10px",
          }}
        >
          <label
            htmlFor="cms-page-selector"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontWeight: 600,
              fontSize: "14px",
            }}
          >
            Page à modifier

            <select
              id="cms-page-selector"
              value={currentPage}
              onChange={(event) =>
                setCurrentPage(event.target.value as PageId)
              }
              disabled={isSaving || isSeoSaving}
              style={{
                minWidth: "155px",
                padding: "9px 12px",
                border: "1px solid #b9bfd2",
                borderRadius: "5px",
                background: "#fff",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              {pages.map((page) => (
                <option key={page.id} value={page.id}>
                  {page.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => setSeoPanelOpen((open) => !open)}
            disabled={isLoading}
            aria-expanded={seoPanelOpen}
            style={{
              padding: "10px 14px",
              border: "1px solid #2a3890",
              borderRadius: "6px",
              background: seoPanelOpen ? "#2a3890" : "#fff",
              color: seoPanelOpen ? "#fff" : "#2a3890",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {seoPanelOpen ? "Fermer SEO" : "Référencement SEO"}
          </button>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut || isSaving || isSeoSaving}
            style={{
              padding: "10px 16px",
              border: "1px solid #d9dce5",
              borderRadius: "6px",
              background: "#fff",
              color: "#b42318",
              fontSize: "13px",
              fontWeight: 700,
              cursor: loggingOut ? "wait" : "pointer",
            }}
          >
            {loggingOut ? "Déconnexion..." : "Déconnexion"}
          </button>
        </div>
      </header>

      {seoPanelOpen && !isLoading && (
        <section
          aria-label="Paramètres de référencement SEO"
          style={{
            padding: "18px 24px",
            borderBottom: "1px solid #d9dce5",
            background: "#f7f8fc",
            fontFamily: "Arial, sans-serif",
            overflowY: "auto",
            maxHeight: "42dvh",
          }}
        >
          <div style={{ marginBottom: "14px" }}>
            <h2
              style={{
                margin: "0 0 5px",
                color: "#171a2b",
                fontSize: "17px",
              }}
            >
              Référencement — {activePage.label}
            </h2>

            <p
              style={{
                margin: 0,
                color: "#69708a",
                fontSize: "12px",
              }}
            >
              Ces paramètres sont indépendants du contenu de la page.
              Enregistrez-les séparément.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "14px",
            }}
          >
            <div>
              <label htmlFor="seo-title" style={fieldLabelStyle}>
                Titre SEO
              </label>

              <input
                id="seo-title"
                type="text"
                maxLength={200}
                value={activeSeo.title}
                onChange={(event) =>
                  updateSeo("title", event.target.value)
                }
                style={fieldStyle}
                placeholder="Titre de la page dans Google"
              />

              <small style={{ color: "#69708a", fontSize: "11px" }}>
                {activeSeo.title.length} caractères
              </small>
            </div>

            <div>
              <label htmlFor="seo-description" style={fieldLabelStyle}>
                Meta description
              </label>

              <textarea
                id="seo-description"
                rows={3}
                maxLength={500}
                value={activeSeo.description}
                onChange={(event) =>
                  updateSeo("description", event.target.value)
                }
                style={{
                  ...fieldStyle,
                  resize: "vertical",
                }}
                placeholder="Description affichée dans les résultats de recherche"
              />

              <small style={{ color: "#69708a", fontSize: "11px" }}>
                {activeSeo.description.length} caractères
              </small>
            </div>

            <div>
              <label htmlFor="seo-image" style={fieldLabelStyle}>
                Image de partage (Open Graph)
              </label>

              <input
                id="seo-image"
                type="text"
                value={activeSeo.og_image}
                onChange={(event) =>
                  updateSeo("og_image", event.target.value)
                }
                style={fieldStyle}
                placeholder="/images/album/019.jpg"
              />

              <small style={{ color: "#69708a", fontSize: "11px" }}>
                Chemin local ou URL complète. La bibliothèque média viendra ensuite.
              </small>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <label
                htmlFor="seo-noindex"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "9px",
                  color: "#252a3d",
                  fontSize: "13px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <input
                  id="seo-noindex"
                  type="checkbox"
                  checked={activeSeo.noindex}
                  onChange={(event) =>
                    updateSeo("noindex", event.target.checked)
                  }
                />
                Empêcher l'indexation de cette page
              </label>

              <small style={{ color: "#69708a", fontSize: "11px" }}>
                Activez uniquement si vous ne souhaitez pas que cette page
                apparaisse dans les moteurs de recherche.
              </small>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "16px",
            }}
          >
            <button
              type="button"
              onClick={saveSeo}
              disabled={isSeoSaving || isSaving}
              style={{
                padding: "11px 20px",
                border: 0,
                borderRadius: "6px",
                background: isSeoSaving ? "#6978bd" : "#2a3890",
                color: "#fff",
                fontSize: "13px",
                fontWeight: 700,
                cursor: isSeoSaving ? "wait" : "pointer",
              }}
            >
              {isSeoSaving ? "Enregistrement..." : "Enregistrer le SEO"}
            </button>
          </div>
        </section>
      )}

      <main style={{ flex: 1, minHeight: 0 }}>
        {isLoading ? (
          <div
            style={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Arial, sans-serif",
              color: "#69708a",
            }}
          >
            Chargement du contenu...
          </div>
        ) : (
          <Puck
            key={currentPage}
            config={adminPuckConfig}
            data={pageData[currentPage]}
            headerTitle={`DEMFAST CMS — ${activePage.label}`}
            headerPath={activePage.path}
            height="100%"
            dictionary={{
              "header-publish": "Enregistrer dans Supabase",
            }}
            onChange={updatePageData}
            onPublish={publishPage}
          />
        )}
      </main>
    </div>
  );
}
