
import type { Metadata } from "next";

import { company } from "@/lib/content";
import { createClient } from "@/lib/supabase/server";

import {
  PAGE_SEO_DEFAULTS,
  type CmsPageId,
  type PageSeo,
} from "@/lib/puck/seo";

export async function getPageSeo(
  slug: CmsPageId
): Promise<PageSeo> {
  const fallback = PAGE_SEO_DEFAULTS[slug];
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_page_seo")
    .select("title, description, og_image, noindex")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error(`Erreur SEO (${slug}):`, error);
    return fallback;
  }

  if (!data) {
    return fallback;
  }

  return {
    title:
      typeof data.title === "string" && data.title.trim()
        ? data.title
        : fallback.title,

    description:
      typeof data.description === "string" && data.description.trim()
        ? data.description
        : fallback.description,

    og_image:
      typeof data.og_image === "string" && data.og_image.trim()
        ? data.og_image
        : fallback.og_image,

    noindex:
      typeof data.noindex === "boolean"
        ? data.noindex
        : fallback.noindex,
  };
}

export function createPageMetadata(
  seo: PageSeo,
  canonical: string
): Metadata {
  return {
    title: {
      absolute: seo.title,
    },

    description: seo.description,

    alternates: {
      canonical,
    },

    openGraph: {
      type: "website",
      siteName: company.name,
      locale: "fr_DZ",
      url: canonical,
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: seo.og_image,
          alt: `DEMFAST — ${seo.title}`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [seo.og_image],
    },

    robots: {
      index: !seo.noindex,
      follow: !seo.noindex,
    },
  };
}
