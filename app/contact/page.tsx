
import type { Metadata } from "next";
import { Render, type Data } from "@puckeditor/core";

import ContactForm from "@/components/ContactForm";
import ContactInfo, {
  type ContactInfoProps,
} from "@/components/ContactInfo";

import { puckConfig, contactData } from "@/lib/puck/contact";
import { getPublishedPage } from "@/lib/puck/get-published-page";
import {
  createPageMetadata,
  getPageSeo,
} from "@/lib/puck/get-page-seo";
import {
  company,
  isFormula,
  type FormulaId,
} from "@/lib/content";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("contact");
  return createPageMetadata(seo, "/contact");
}

type PublicContactSectionProps = ContactInfoProps & {
  id: string;
};

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ formule?: string | string[] }>;
}) {
  const { formule } = await searchParams;

  const selectedFormula: FormulaId | "" = isFormula(formule)
    ? formule
    : "";

  const pageData = await getPublishedPage(
    "contact",
    contactData
  );

  const publicContactConfig = {
    ...puckConfig,
    components: {
      ...puckConfig.components,
      ContactSectionBlock: {
        ...puckConfig.components.ContactSectionBlock,

        render: ({
          id,
          ...infoProps
        }: PublicContactSectionProps) => (
          <section className="section wrap contact">
            <ContactForm
              key={`${id}-${selectedFormula}`}
              formule={selectedFormula}
            />

            <ContactInfo
              key={`${id}-info`}
              {...infoProps}
            />
          </section>
        ),
      },
    },
  } satisfies typeof puckConfig;

  return (
    <Render
      config={publicContactConfig}
      data={pageData as Data}
    />
  );
}
