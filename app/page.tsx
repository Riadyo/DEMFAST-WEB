
import type { Metadata } from "next";
import { Render } from "@puckeditor/core";

import { puckConfig } from "@/lib/puck/contact";
import { getPublishedPage } from "@/lib/puck/get-published-page";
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
  const pageData = await getPublishedPage("accueil");

  return <Render config={puckConfig} data={pageData} />;
}
