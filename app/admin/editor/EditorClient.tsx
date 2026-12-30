
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Puck, type Data } from "@puckeditor/core";
import "@puckeditor/core/puck.css";

import { createClient } from "@/lib/supabase/client";
import { aboutData, initialData } from "@/lib/puck/config";
import { formulesData } from "@/lib/puck/formules";
import { contactData, puckConfig } from "@/lib/puck/contact";

type PageId = "accueil" | "a-propos" | "formules" | "contact";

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

export default function EditorClient() {
  const router = useRouter();

  const [currentPage, setCurrentPage] = useState<PageId>("accueil");
  const [pageData, setPageData] = useState<Record<PageId, Data>>(
    defaultPageData
  );

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const [storageMessage, setStorageMessage] = useState(
    "Chargement des pages..."
  );
  const [storageIsError, setStorageIsError] = useState(false);

  const activePage = pages.find((page) => page.id === currentPage)!;

  // Load saved pages from Supabase.
  useEffect(() => {
    let isMounted = true;

    async function loadPages() {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("cms_pages")
        .select("slug, data");

      if (!isMounted) return;

      if (error) {
        setStorageMessage(
          `Erreur de chargement : ${error.message}`
        );
        setStorageIsError(true);
        setIsLoading(false);
        return;
      }

      if (data && data.length > 0) {
        setPageData((previous) => {
          const updated: Record<PageId, Data> = { ...previous };

          for (const row of data) {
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

        setStorageMessage(
          `${data.length} page(s) chargée(s) depuis Supabase.`
        );
      } else {
        setStorageMessage(
          "Aucune page enregistrée. Les contenus par défaut sont chargés."
        );
      }

      setIsLoading(false);
    }

    loadPages();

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

  // Save the currently published page to Supabase.
  async function publishPage(data: Data) {
    const pageToSave = currentPage;
    const pageLabel =
      pages.find((page) => page.id === pageToSave)?.label ??
      pageToSave;

    updatePageData(data);
    setIsSaving(true);
    setStorageIsError(false);
    setStorageMessage("Enregistrement dans Supabase...");

    const supabase = createClient();

    const { data: userData, error: userError } =
      await supabase.auth.getUser();

    if (userError || !userData.user) {
      setStorageMessage(
        "Session invalide. Veuillez vous reconnecter."
      );
      setStorageIsError(true);
      setIsSaving(false);
      return;
    }

    const { error } = await supabase
      .from("cms_pages")
      .upsert(
        {
          slug: pageToSave,
          data,
          updated_at: new Date().toISOString(),
          updated_by: userData.user.id,
        },
        {
          onConflict: "slug",
        }
      );

    if (error) {
      console.error("CMS save error:", error);
      setStorageMessage(
        `Erreur d'enregistrement : ${error.message}`
      );
      setStorageIsError(true);
    } else {
      setStorageMessage(
        `La page « ${pageLabel} » a été enregistrée dans Supabase.`
      );
    }

    setIsSaving(false);
  }

  async function handleLogout() {
    setLoggingOut(true);
    setStorageIsError(false);

    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      setStorageMessage(
        "La déconnexion a échoué. Veuillez réessayer."
      );
      setStorageIsError(true);
      setLoggingOut(false);
      return;
    }

    router.replace("/admin/login");
    router.refresh();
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
            gap: "14px",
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
              disabled={isSaving}
              style={{
                minWidth: "180px",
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
            onClick={handleLogout}
            disabled={loggingOut || isSaving}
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
            config={puckConfig}
            data={pageData[currentPage]}
            headerTitle={`DEMFAST CMS — ${activePage.label}`}
            headerPath={activePage.path}
            height="calc(100dvh - 64px)"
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
