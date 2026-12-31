
import type { MetadataRoute } from "next";

import { company, nav } from "@/lib/content";
import { createClient } from "@/lib/supabase/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createClient();

  const [pagesResult, seoResult] = await Promise.all([
    supabase
      .from("cms_pages")
      .select("slug, updated_at")
      .eq("status", "published")
      .eq("is_system", false)
      .not("published_at", "is", null),

    supabase
      .from("cms_page_seo")
      .select("slug, noindex"),
  ]);

  if (pagesResult.error) {
    console.error("Erreur de chargement du sitemap CMS :", pagesResult.error);
    throw new Error("Impossible de charger les pages publiées du sitemap.", {
      cause: pagesResult.error,
    });
  }

  if (seoResult.error) {
    console.error("Erreur de chargement du SEO du sitemap :", seoResult.error);
    throw new Error("Impossible de charger les paramètres SEO du sitemap.", {
      cause: seoResult.error,
    });
  }

  const noindexSlugs = new Set(
    (seoResult.data ?? [])
      .filter((seo) => seo.noindex)
      .map((seo) => seo.slug)
  );

  const systemPages: MetadataRoute.Sitemap = nav.map(({ href }) => ({
    url: new URL(href, company.url).toString(),
  }));

  const customPages: MetadataRoute.Sitemap = (pagesResult.data ?? [])
    .filter((page) => !noindexSlugs.has(page.slug))
    .map((page) => ({
      url: new URL(`/${page.slug}`, company.url).toString(),
      lastModified: new Date(page.updated_at),
    }));

  return [...systemPages, ...customPages];
}
