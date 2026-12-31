
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Puck, type Data } from "@puckeditor/core";
import { createClient } from "@/lib/supabase/client";
import { adminPuckConfig } from "@/lib/puck/admin-config";

type CustomPageEditorClientProps = {
  slug: string;
  title: string;
  status: string;
  initialData: unknown;
};

function isValidPuckData(value: unknown): value is Data {
  if (!value || typeof value !== "object") return false;

  const data = value as Record<string, unknown>;

  return (
    typeof data.root === "object" &&
    data.root !== null &&
    Array.isArray(data.content)
  );
}

const EMPTY_DATA: Data = {
  root: {},
  content: [],
};

export default function CustomPageEditorClient({
  slug,
  title,
  status: initialStatus,
  initialData,
}: CustomPageEditorClientProps) {
  const router = useRouter();

  const [pageData, setPageData] = useState<Data>(
    isValidPuckData(initialData) ? initialData : EMPTY_DATA
  );
  const [status, setStatus] = useState(initialStatus);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [hasError, setHasError] = useState(false);

  function updatePageData(data: Data) {
    setPageData(data);
  }

  async function saveContent(data: Data = pageData) {
    setIsSaving(true);
    setHasError(false);
    setMessage("Enregistrement du contenu...");

    try {
      const supabase = createClient();

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        throw new Error("Session invalide. Veuillez vous reconnecter.");
      }

      const { data: updatedPage, error } = await supabase
        .from("cms_pages")
        .update({
          data,
          updated_at: new Date().toISOString(),
          updated_by: authData.user.id,
        })
        .eq("slug", slug)
        .eq("is_system", false)
        .select("slug")
        .maybeSingle();

      if (error) throw error;

      if (!updatedPage) {
        throw new Error("Page introuvable ou modification non autorisée.");
      }

      setPageData(data);
      setMessage("Contenu enregistré avec succès.");
    } catch (error) {
      console.error("Custom page save error:", error);
      setMessage(
        error instanceof Error
          ? `Erreur : ${error.message}`
          : "Erreur lors de l'enregistrement."
      );
      setHasError(true);
    } finally {
      setIsSaving(false);
    }
  }

  async function changePublication(nextStatus: "published" | "draft") {
    if (nextStatus === "published" && pageData.content.length === 0) {
      setMessage("Ajoute au moins un bloc avant de publier cette page.");
      setHasError(true);
      return;
    }

    setIsSaving(true);
    setHasError(false);
    setMessage(
      nextStatus === "published"
        ? "Publication de la page..."
        : "Retrait de la publication..."
    );

    try {
      const supabase = createClient();

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        throw new Error("Session invalide. Veuillez vous reconnecter.");
      }

      const now = new Date().toISOString();

      const { data: updatedPage, error } = await supabase
        .from("cms_pages")
        .update({
          data: pageData,
          status: nextStatus,
          published_at: nextStatus === "published" ? now : null,
          updated_at: now,
          updated_by: authData.user.id,
        })
        .eq("slug", slug)
        .eq("is_system", false)
        .select("slug")
        .maybeSingle();

      if (error) throw error;

      if (!updatedPage) {
        throw new Error("Page introuvable ou modification non autorisée.");
      }

      setStatus(nextStatus);
      setMessage(
        nextStatus === "published"
          ? "Page publiée avec succès."
          : "Page retirée de la publication. Elle est maintenant en brouillon."
      );

      router.refresh();
    } catch (error) {
      console.error("Custom page publication error:", error);
      setMessage(
        error instanceof Error
          ? `Erreur : ${error.message}`
          : "Erreur lors du changement de publication."
      );
      setHasError(true);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#f5f5f5]">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 bg-white px-5 py-4">
        <div className="min-w-0">
          <a
            href="/admin/pages"
            className="mb-1 inline-block text-sm text-gray-500 hover:text-black"
          >
            ← Retour à la gestion des pages
          </a>

          <h1 className="truncate text-xl font-semibold text-gray-950">
            {title}
          </h1>

          <p className="text-sm text-gray-500">
            /{slug} ·{" "}
            {status === "published" ? "Publiée" : "Brouillon"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => saveContent()}
            disabled={isSaving}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Enregistrer
          </button>

          {status === "published" ? (
            <button
              type="button"
              onClick={() => changePublication("draft")}
              disabled={isSaving}
              className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Retirer de la publication
            </button>
          ) : (
            <button
              type="button"
              onClick={() => changePublication("published")}
              disabled={isSaving}
              className="rounded-lg bg-[#8c1d24] px-4 py-2 text-sm font-medium text-white hover:bg-[#70171d] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Publier
            </button>
          )}
        </div>
      </header>

      {message && (
        <div
          role="status"
          className={`border-b px-5 py-3 text-sm ${
            hasError
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-gray-200 bg-white text-gray-700"
          }`}
        >
          {message}
        </div>
      )}

      <section className="min-h-0 flex-1">
        <Puck
          key={slug}
          config={adminPuckConfig}
          data={pageData}
          headerTitle={`DEMFAST CMS — ${title}`}
          headerPath={`/${slug}`}
          height="100%"
          dictionary={{
            "header-publish": "Enregistrer le contenu",
          }}
          onChange={updatePageData}
          onPublish={saveContent}
        />
      </section>
    </main>
  );
}
