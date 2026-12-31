
import type { Data } from "@puckeditor/core";

import ContactFormPreview from "@/components/ContactFormPreview";
import ContactInfo, { type ContactInfoProps } from "@/components/ContactInfo";
import { puckConfig as baseConfig } from "@/lib/puck/formules";
import { company } from "@/lib/content";

type ContactSectionBlockProps = ContactInfoProps & {
  id: string;
};

const contactSectionBlock = {
  label: "Section contact",
  fields: {
    heading: {
      type: "text" as const,
      label: "Titre des coordonnÃ©es",
    },
    phone: {
      type: "text" as const,
      label: "TÃ©lÃ©phone",
    },
    phoneHref: {
      type: "text" as const,
      label: "Lien tÃ©lÃ©phonique",
    },
    availability: {
      type: "text" as const,
      label: "DisponibilitÃ©",
    },
    email: {
      type: "text" as const,
      label: "Adresse email",
    },
    street: {
      type: "text" as const,
      label: "Adresse",
    },
    city: {
      type: "text" as const,
      label: "Ville",
    },
    mapQuery: {
      type: "text" as const,
      label: "Localisation Google Maps",
    },
    mapLinkLabel: {
      type: "text" as const,
      label: "Texte du lien Google Maps",
    },
  },
  defaultProps: {
    heading: "Nous joindre directement",
    phone: company.phone,
    phoneHref: company.phoneHref,
    availability: "Disponible 7 j / 7",
    email: company.email,
    street: company.street,
    city: company.city,
    mapQuery: "N° 191 Bis, lot Bois des Cars 2, Dely Ibrahim, Alger",
    mapLinkLabel: "Ouvrir dans Google Maps",
  },
  render: ({ id, ...infoProps }: ContactSectionBlockProps) => (
    <section className="section wrap contact">
      <ContactFormPreview key={`${id}-form`} />
      <ContactInfo key={`${id}-info`} {...infoProps} />
    </section>
  ),
};

export const puckConfig = {
  ...baseConfig,
  components: {
    ...baseConfig.components,
    ContactSectionBlock: contactSectionBlock,
  },
};

export const contactData: Data = {
  root: {},
  content: [
    {
      type: "PageHeadBlock",
      props: {
        id: "contact-head",
        title: "Demandez votre devis gratuit",
        description:
          "DÃ©crivez votre dÃ©mÃ©nagement et laissez-nous un numÃ©ro pour vous rÃ©pondre.",
        photo: "/images/album/029.jpg",
        alt: "VÃ©hicule DEMFAST garÃ© dans une rue",
      },
    },
    {
      type: "ContactSectionBlock",
      props: {
        id: "contact-section",
        heading: "Nous joindre directement",
        phone: company.phone,
        phoneHref: company.phoneHref,
        availability: "Disponible 7 j / 7",
        email: company.email,
        street: company.street,
        city: company.city,
        mapQuery: "N° 191 Bis, lot Bois des Cars 2, Dely Ibrahim, Alger",
        mapLinkLabel: "Ouvrir dans Google Maps",
      },
    },
  ],
};
