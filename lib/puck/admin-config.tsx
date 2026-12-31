
import type { Config, CustomFieldRender } from "@puckeditor/core";

import MediaPickerField from "@/components/admin/MediaPickerField";
import { puckConfig as publicConfig } from "@/lib/puck/contact";

const renderMediaField: CustomFieldRender<string> = ({
  value,
  onChange,
}) => (
  <MediaPickerField
    value={value ?? ""}
    onChange={onChange}
  />
);

function mediaField(label: string) {
  return {
    type: "custom" as const,
    label,
    render: renderMediaField,
  };
}

const adminConfig = {
  ...publicConfig,
  components: {
    ...publicConfig.components,

    HeroBlock: {
      ...publicConfig.components.HeroBlock,
      fields: {
        ...publicConfig.components.HeroBlock.fields,
        image: mediaField("Image de la bannière"),
      },
    },

    PageHeadBlock: {
      ...publicConfig.components.PageHeadBlock,
      fields: {
        ...publicConfig.components.PageHeadBlock.fields,
        photo: mediaField("Photo de l'en-tête"),
      },
    },

    ServicesBlock: {
      ...publicConfig.components.ServicesBlock,
      fields: {
        ...publicConfig.components.ServicesBlock.fields,
        items: {
          type: "array" as const,
          label: "Prestations",
          arrayFields: {
            title: { type: "text" as const, label: "Nom du service" },
            text: { type: "textarea" as const, label: "Description" },
            image: mediaField("Image de la prestation"),
            alt: { type: "text" as const, label: "Texte alternatif de l'image" },
          },
          defaultItemProps: {
            title: "Nouveau service",
            text: "Décrivez cette prestation.",
            image: "/images/services/particuliers.jpg",
            alt: "Illustration du service",
          },
          getItemSummary: (item: { title?: string }) =>
            item.title || "Nouveau service",
        },
      },
    },

    GalleryBlock: {
      ...publicConfig.components.GalleryBlock,
      fields: {
        ...publicConfig.components.GalleryBlock.fields,
        photos: {
          type: "array" as const,
          label: "Photographies",
          arrayFields: {
            src: mediaField("Photographie"),
            caption: { type: "text" as const, label: "Légende" },
          },
          defaultItemProps: {
            src: "/images/album/019.jpg",
            caption: "Nouvelle photographie",
          },
          getItemSummary: (item: { caption?: string }) =>
            item.caption || "Photo sans légende",
        },
      },
    },

    TestimonialBlock: {
      ...publicConfig.components.TestimonialBlock,
      fields: {
        ...publicConfig.components.TestimonialBlock.fields,
        attestationSrc: mediaField("Document du témoignage"),
      },
    },
  },
};

export const adminPuckConfig = adminConfig as Config;
