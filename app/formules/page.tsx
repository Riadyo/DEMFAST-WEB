
import type { Metadata } from "next";
import { Render } from "@puckeditor/core";

import { puckConfig } from "@/lib/puck/contact";
import { formulesData } from "@/lib/puck/formules";
import { getPublishedPage } from "@/lib/puck/get-published-page";
import {
  createPageMetadata,
  getPageSeo,
} from "@/lib/puck/get-page-seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("formules");
  return createPageMetadata(seo, "/formules");
}

export default async function Formules() {
  const pageData = await getPublishedPage(
    "formules",
    formulesData
  );

  return <Render config={puckConfig} data={pageData} />;
}
