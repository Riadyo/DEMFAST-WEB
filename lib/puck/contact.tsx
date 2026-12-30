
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
      label: "Titre des coordonnées",
    },
    phone: {
      type: "text" as const,
      label: "Téléphone",
    },
    phoneHref: {
      type: "text" as const,
      label: "Lien téléphonique",
    },
    availability: {
      type: "text" as const,
      label: "Disponibilité",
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
    mapQuery: "Lotissement Charbonnier, Saïd Hamdine, Bir Mourad Raïs",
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
          "Décrivez votre déménagement et laissez-nous un numéro pour vous répondre.",
        photo: "/images/album/029.jpg",
        alt: "Véhicule DEMFAST garé dans une rue",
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
        mapQuery: "Lotissement Charbonnier, Saïd Hamdine, Bir Mourad Raïs",
        mapLinkLabel: "Ouvrir dans Google Maps",
      },
    },
  ],
};
