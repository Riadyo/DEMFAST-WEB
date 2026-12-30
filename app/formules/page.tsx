
import type { Metadata } from "next";
import { Render, type Data } from "@puckeditor/core";

import { puckConfig } from "@/lib/puck/contact";
import { formulesData } from "@/lib/puck/formules";
import { getPublishedPage } from "@/lib/puck/get-published-page";

export const metadata: Metadata = {
  title: "Nos formules de déménagement",
  description:
    "Rouge, bleu ou blanche : comparez les trois formules DEMFAST et choisissez ce que vous nous confiez. Devis gratuit.",
  alternates: { canonical: "/formules" },
};

export const dynamic = "force-dynamic";

export default async function Formules() {
  const pageData = await getPublishedPage(
    "formules",
    formulesData
  );

  return <Render config={puckConfig} data={pageData} />;
}
