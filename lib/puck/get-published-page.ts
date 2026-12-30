
import type { Data } from "@puckeditor/core";
import { createClient } from "@/lib/supabase/server";

export type CmsPageSlug =
  | "accueil"
  | "a-propos"
  | "formules"
  | "contact";

export async function getPublishedPage(
  slug: CmsPageSlug,
  fallback: Data
): Promise<Data> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_pages")
    .select("data")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error(`Erreur de chargement CMS (${slug}):`, error);
    return fallback;
  }

  const candidate = data?.data as Data | null;

  if (
    candidate &&
    typeof candidate === "object" &&
    candidate.root &&
    Array.isArray(candidate.content)
  ) {
    return candidate;
  }

  return fallback;
}
