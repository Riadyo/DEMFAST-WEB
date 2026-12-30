
import type { Metadata } from "next";
import { Render, type Data } from "@puckeditor/core";

import { aboutData } from "@/lib/puck/config";
import { puckConfig } from "@/lib/puck/contact";
import { getPublishedPage } from "@/lib/puck/get-published-page";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "DEMFAST étudie, planifie et réalise votre projet de déménagement jusqu’à son terme. Découvrez notre dépôt, nos véhicules et notre matériel.",
  alternates: { canonical: "/a-propos" },
};

export const dynamic = "force-dynamic";

export default async function About() {
  const pageData = await getPublishedPage(
    "a-propos",
    aboutData as Data
  );

  return <Render config={puckConfig} data={pageData} />;
}
