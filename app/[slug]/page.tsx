
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Render } from "@puckeditor/core";

import { puckConfig } from "@/lib/puck/contact";
import { createPageMetadata } from "@/lib/puck/get-page-seo";
import type { PageSeo } from "@/lib/puck/seo";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type CustomPageParams = {
  params: Promise<{
    slug: string;
  }>;
};

const DEFAULT_OG_IMAGE = "/images/album/019.jpg";

async function getCustomPage(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_pages")
    .select("slug, title, status, is_system, data")
    .eq("slug", slug)
    .eq("status", "published")
    .eq("is_system", false)
    .not("published_at", "is", null)
    .maybeSingle();

  if (error) {
    console.error(`Erreur de chargement de la page (${slug}):`, error);
    return null;
  }

  if (!data) return null;

  const pageData = data.data;

  if (
    !pageData ||
    typeof pageData !== "object" ||
    !("root" in pageData) ||
    !("content" in pageData) ||
    !Array.isArray(pageData.content)
  ) {
    console.error(`Données Puck invalides pour la page ${slug}.`);
    return null;
  }

  return {
    ...data,
    data: pageData,
  };
}

export async function generateMetadata({
  params,
}: CustomPageParams): Promise<Metadata> {
  const { slug } = await params;
  const page = await getCustomPage(slug);

  if (!page) notFound();

  const supabase = await createClient();

  const { data: seo, error } = await supabase
    .from("cms_page_seo")
    .select("title, description, og_image, noindex")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error(`Erreur SEO (${slug}):`, error);
  }

  const pageSeo: PageSeo = {
    title:
      typeof seo?.title === "string" && seo.title.trim()
        ? seo.title
        : page.title,

    description:
      typeof seo?.description === "string" && seo.description.trim()
        ? seo.description
        : `Découvrez ${page.title} sur le site DEMFAST.`,

    og_image:
      typeof seo?.og_image === "string" && seo.og_image.trim()
        ? seo.og_image
        : DEFAULT_OG_IMAGE,

    noindex:
      typeof seo?.noindex === "boolean" ? seo.noindex : false,
  };

  return createPageMetadata(pageSeo, `/${slug}`);
}

export default async function CustomPublicPage({
  params,
}: CustomPageParams) {
  const { slug } = await params;
  const page = await getCustomPage(slug);

  if (!page) notFound();

  return <Render config={puckConfig} data={page.data} />;
}
