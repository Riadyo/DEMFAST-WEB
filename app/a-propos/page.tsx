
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
  const seo = await getPageSeo("a-propos");
  return createPageMetadata(seo, "/a-propos");
}

export default async function About() {
  const pageData = await getPublishedPage("a-propos");

  return <Render config={puckConfig} data={pageData} />;
}
