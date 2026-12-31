
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const reservedSlugs = ["accueil", "a-propos", "formules", "contact"];

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function CreatePageForm() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  function handleTitleChange(value: string) {
    setTitle(value);

    if (!slugManuallyEdited) {
      setSlug(slugify(value));
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanSlug = slugify(slug);

    if (!cleanTitle || !cleanSlug) {
      setMessage("Le titre et l'URL sont obligatoires.");
      setIsError(true);
      return;
    }

    if (reservedSlugs.includes(cleanSlug)) {
      setMessage("Cette URL est réservée à une page principale.");
      setIsError(true);
      return;
    }

    if (cleanSlug.length > 80) {
      setMessage("L'URL ne doit pas dépasser 80 caractères.");
      setIsError(true);
      return;
    }

    setIsCreating(true);
    setMessage("");
    setIsError(false);

    try {
      const supabase = createClient();

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        throw new Error("Session invalide. Veuillez vous reconnecter.");
      }

      const { error } = await supabase.from("cms_pages").insert({
        slug: cleanSlug,
        title: cleanTitle,
        status: "draft",
        is_system: false,
        published_at: null,
        sort_order: 1000,
        data: {
          root: {},
          content: [],
        },
        updated_at: new Date().toISOString(),
        updated_by: authData.user.id,
      });

      if (error) {
        if (error.code === "23505") {
          throw new Error("Cette URL existe déjà. Choisissez-en une autre.");
        }

        throw error;
      }

      setTitle("");
      setSlug("");
      setSlugManuallyEdited(false);
      setMessage(`La page « ${cleanTitle} » a été créée en brouillon.`);
      router.refresh();
    } catch (error) {
      console.error("Page creation error:", error);

      setMessage(
        error instanceof Error
          ? error.message
          : "Impossible de créer la page."
      );

      setIsError(true);
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        alignItems: "end",
        gap: 14,
        padding: 20,
        marginBottom: 24,
        background: "#fff",
        border: "1px solid #e2e5ed",
        borderRadius: 12,
      }}
    >
      <div>
        <label htmlFor="new-page-title" style={labelStyle}>
          Titre de la page
        </label>
        <input
          id="new-page-title"
          value={title}
          onChange={(event) => handleTitleChange(event.target.value)}
          maxLength={120}
          placeholder="Ex. Nos réalisations"
          required
          style={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="new-page-slug" style={labelStyle}>
          Adresse URL
        </label>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{ color: "#687086" }}>/</span>
          <input
            id="new-page-slug"
            value={slug}
            onChange={(event) => {
              setSlugManuallyEdited(true);
              setSlug(slugify(event.target.value));
            }}
            maxLength={80}
            placeholder="nos-realisations"
            required
            style={inputStyle}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isCreating}
        style={buttonStyle}
      >
        {isCreating ? "Création..." : "Créer en brouillon"}
      </button>

      {message && (
        <p
          role="status"
          style={{
            gridColumn: "1 / -1",
            margin: 0,
            color: isError ? "#b42318" : "#176b3a",
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          {message}
        </p>
      )}
    </form>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  marginBottom: 7,
  color: "#252a3d",
  fontSize: 13,
  fontWeight: 700,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "11px 12px",
  border: "1px solid #cbd0df",
  borderRadius: 7,
  background: "#fff",
  color: "#20243a",
  fontSize: 14,
};

const buttonStyle: React.CSSProperties = {
  padding: "12px 18px",
  border: 0,
  borderRadius: 7,
  background: "#2a3890",
  color: "#fff",
  fontSize: 13,
  fontWeight: 700,
  cursor: "pointer",
};
