
import type { Data } from "@puckeditor/core";

import { createClient } from "@/lib/supabase/server";

export type CmsPageSlug =
  | "accueil"
  | "a-propos"
  | "formules"
  | "contact";

function isValidPuckData(value: unknown): value is Data {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.root === "object" &&
    candidate.root !== null &&
    Array.isArray(candidate.content)
  );
}

export async function getPublishedPage(
  slug: CmsPageSlug
): Promise<Data> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_pages")
    .select("data")
    .eq("slug", slug)
    .eq("status", "published")
    .eq("is_system", true)
    .not("published_at", "is", null)
    .maybeSingle();

  if (error) {
    console.error(`Erreur de chargement CMS (${slug}):`, error);
    throw new Error(
      `Impossible de charger la page publiée "${slug}".`,
      { cause: error }
    );
  }

  if (!data) {
    throw new Error(
      `La page système "${slug}" est introuvable ou n'est pas publiée.`
    );
  }

  if (!isValidPuckData(data.data)) {
    throw new Error(
      `Les données CMS de la page "${slug}" sont invalides.`
    );
  }

  return data.data;
}
