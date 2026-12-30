
import type { Metadata } from "next";
import { Render, type Data } from "@puckeditor/core";

import ContactForm from "@/components/ContactForm";
import ContactInfo, {
  type ContactInfoProps,
} from "@/components/ContactInfo";

import { puckConfig } from "@/lib/puck/contact";
import { contactData } from "@/lib/puck/contact";
import { getPublishedPage } from "@/lib/puck/get-published-page";
import { company, isFormula, type FormulaId } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact et devis gratuit",
  description: `Demandez votre devis de déménagement gratuit ou appelez DEMFAST au ${company.phone}, 7 jours sur 7.`,
  alternates: { canonical: "/contact" },
};

export const dynamic = "force-dynamic";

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
