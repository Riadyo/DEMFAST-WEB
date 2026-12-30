
import type { Metadata } from "next";
import { Render, type Data } from "@puckeditor/core";

import { createClient } from "@/lib/supabase/server";
import { initialData } from "@/lib/puck/config";
import { puckConfig } from "@/lib/puck/contact";
import {
  createPageMetadata,
  getPageSeo,
} from "@/lib/puck/get-page-seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("accueil");
  return createPageMetadata(seo, "/");
}

export default async function Home() {
  const supabase = await createClient();

  const { data: savedPage, error } = await supabase
    .from("cms_pages")
    .select("data")
    .eq("slug", "accueil")
    .maybeSingle();

  if (error) {
    console.error("Erreur de chargement de la page d'accueil :", error);
  }

  const candidate = savedPage?.data as Data | null;

  const pageData =
    candidate &&
    candidate.root &&
    Array.isArray(candidate.content)
      ? candidate
      : (initialData as Data);

  return <Render config={puckConfig} data={pageData} />;
}
