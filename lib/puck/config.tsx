
import type { Config } from "@puckeditor/core";
import Image from "next/image";

import Hero from "@/components/Hero";
import PageHead from "@/components/PageHead";
import Album, { type AlbumPhoto } from "@/components/Album";
import Attestation from "@/components/Attestation";
import CallBand from "@/components/CallBand";
import FormulaMover from "@/components/FormulaMover";
import { album, clients, formulas, services } from "@/lib/content";

type ServiceItem = {
  title: string;
  text: string;
  image: string;
  alt: string;
};

type ClientLogoItem = {
  name: string;
  file: string;
  w: number;
  h: number;
};

type StrengthItem = {
  term: string;
  text: string;
};

type Components = {
  HeroBlock: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    quoteLabel: string;
    phoneLabel: string;
  };
  PageHeadBlock: {
    title: string;
    description: string;
    photo: string;
    alt: string;
  };
  FormulaMoverBlock: {
    heading: string;
    description: string;
    rougeName: string;
    rougePromise: string;
    rougeSummary: string;
    bleuName: string;
    bleuPromise: string;
    bleuSummary: string;
    blancheName: string;
    blanchePromise: string;
    blancheSummary: string;
  };
  HeadingBlock: {
    title: string;
  };
  TextBlock: {
    text: string;
  };
  ButtonBlock: {
    label: string;
    href: string;
  };
  CallBandBlock: {
    title: string;
    description: string;
    quoteLabel: string;
    phoneLabel: string;
  };
  ServicesBlock: {
    heading: string;
    intro: string;
    items: ServiceItem[];
  };
  ClientsBlock: {
    heading: string;
    items: ClientLogoItem[];
  };
  StrengthsBlock: {
    heading: string;
    items: StrengthItem[];
  };
  GalleryBlock: {
    heading: string;
    intro: string;
    photos: AlbumPhoto[];
  };
  TestimonialBlock: {
    quote: string;
    author: string;
    role: string;
    attestationSrc: string;
    attestationAlt: string;
    previewLabel: string;
    dialogLabel: string;
  };
};

const serviceItems: ServiceItem[] = services.map((service) => ({
  title: service.title,
  text: service.text,
  image: service.image,
  alt: service.alt,
}));

const galleryPhotos: AlbumPhoto[] = album.map((photo) => ({
  src: `/images/album/${photo.id}.jpg`,
  caption: photo.caption,
}));

const clientLogoItems: ClientLogoItem[] = clients.map((client) => ({
  name: client.name,
  file: client.file,
  w: client.w,
  h: client.h,
}));

const aboutStrengths: StrengthItem[] = [
  {
    term: "Disponibilité",
    text: "Nous sommes joignables et à votre service 7 jours sur 7.",
  },
  {
    term: "Qualité",
    text: "Une équipe expérimentée, avec un savoir-faire acquis en Europe.",
  },
  {
    term: "Garantie",
    text: "Le confort et la sécurité de vos biens, tout au long du déménagement.",
  },
];

const rougeFormula = formulas.find((f) => f.id === "rouge")!;
const bleuFormula = formulas.find((f) => f.id === "bleu")!;
const blancheFormula = formulas.find((f) => f.id === "blanche")!;

export const puckConfig: Config<Components> = {
  components: {
    HeroBlock: {
      label: "Bannière principale",
      fields: {
        title: { type: "text", label: "Titre principal" },
        description: { type: "textarea", label: "Description" },
        image: { type: "text", label: "Chemin de l'image" },
        imageAlt: { type: "text", label: "Description de l'image" },
        quoteLabel: { type: "text", label: "Bouton devis" },
        phoneLabel: { type: "text", label: "Bouton téléphone" },
      },
      defaultProps: {
        title: "Déménagez en toute tranquillité",
        description:
          "Déménagement national et international, pour les particuliers et les entreprises. Disponible 7 jours sur 7.",
        image: "/images/album/018.jpg",
        imageAlt: "Camion de déménagement DEMFAST garé dans une rue",
        quoteLabel: "Demander un devis gratuit",
        phoneLabel: "Appeler le 0560 93 43 43",
      },
      render: ({ title, description, image, imageAlt, quoteLabel, phoneLabel }) => (
        <Hero
          title={title}
          description={description}
          image={image}
          imageAlt={imageAlt}
          quoteLabel={quoteLabel}
          phoneLabel={phoneLabel}
        />
      ),
    },

    PageHeadBlock: {
      label: "En-tête de page intérieure",
      fields: {
        title: { type: "text", label: "Titre de la page" },
        description: { type: "textarea", label: "Description" },
        photo: { type: "text", label: "Chemin de la photo" },
        alt: { type: "text", label: "Description de la photo" },
      },
      defaultProps: {
        title: "À propos de DEMFAST",
        description:
          "Découvrez notre entreprise, notre expérience et notre savoir-faire.",
        photo: "/images/album/019.jpg",
        alt: "Camion de déménagement DEMFAST",
      },
      render: ({ title, description, photo, alt }) => (
        <PageHead
          title={title}
          description={description}
          photo={photo}
          alt={alt}
        />
      ),
    },

    FormulaMoverBlock: {
      label: "Comparateur de formules",
      fields: {
        heading: { type: "text", label: "Titre de la section" },
        description: { type: "textarea", label: "Introduction" },
        rougeName: { type: "text", label: "Nom de la formule rouge" },
        rougePromise: { type: "text", label: "Promesse de la formule rouge" },
        rougeSummary: { type: "textarea", label: "Description de la formule rouge" },
        bleuName: { type: "text", label: "Nom de la formule bleue" },
        bleuPromise: { type: "text", label: "Promesse de la formule bleue" },
        bleuSummary: { type: "textarea", label: "Description de la formule bleue" },
        blancheName: { type: "text", label: "Nom de la formule blanche" },
        blanchePromise: { type: "text", label: "Promesse de la formule blanche" },
        blancheSummary: { type: "textarea", label: "Description de la formule blanche" },
      },
      defaultProps: {
        heading: "Qui porte quoi ? Vous décidez.",
        description: "Trois formules, selon ce que vous préférez faire vous-même.",
        rougeName: rougeFormula.name,
        rougePromise: rougeFormula.promise,
        rougeSummary: rougeFormula.summary,
        bleuName: bleuFormula.name,
        bleuPromise: bleuFormula.promise,
        bleuSummary: bleuFormula.summary,
        blancheName: blancheFormula.name,
        blanchePromise: blancheFormula.promise,
        blancheSummary: blancheFormula.summary,
      },
      render: ({
        heading,
        description,
        rougeName,
        rougePromise,
        rougeSummary,
        bleuName,
        bleuPromise,
        bleuSummary,
        blancheName,
        blanchePromise,
        blancheSummary,
      }) => (
        <section className="section wrap">
          <FormulaMover
            heading={heading}
            description={description}
            rougeName={rougeName}
            rougePromise={rougePromise}
            rougeSummary={rougeSummary}
            bleuName={bleuName}
            bleuPromise={bleuPromise}
            bleuSummary={bleuSummary}
            blancheName={blancheName}
            blanchePromise={blanchePromise}
            blancheSummary={blancheSummary}
          />
        </section>
      ),
    },

    HeadingBlock: {
      label: "Titre",
      fields: {
        title: { type: "text", label: "Titre" },
      },
      defaultProps: {
        title: "Votre déménagement en toute sérénité",
      },
      render: ({ title }) => <h2>{title}</h2>,
    },

    TextBlock: {
      label: "Texte",
      fields: {
        text: { type: "textarea", label: "Contenu du texte" },
      },
      defaultProps: {
        text: "DEMFAST vous accompagne dans votre déménagement.",
      },
      render: ({ text }) => <p>{text}</p>,
    },

    ButtonBlock: {
      label: "Bouton",
      fields: {
        label: { type: "text", label: "Texte du bouton" },
        href: { type: "text", label: "Lien de destination" },
      },
      defaultProps: {
        label: "Demander un devis",
        href: "/contact",
      },
      render: ({ label, href }) => (
        <a className="btn" href={href}>
          {label}
        </a>
      ),
    },

    CallBandBlock: {
      label: "Bandeau d'appel",
      fields: {
        title: { type: "text", label: "Titre" },
        description: { type: "textarea", label: "Description" },
        quoteLabel: { type: "text", label: "Bouton devis" },
        phoneLabel: { type: "text", label: "Bouton téléphone" },
      },
      defaultProps: {
        title: "Parlons de votre déménagement",
        description:
          "Devis et conseils gratuits, avec une prise en charge totale de vos biens et mobiliers.",
        quoteLabel: "Demander un devis gratuit",
        phoneLabel: "Appeler le 0560 93 43 43",
      },
      render: ({ title, description, quoteLabel, phoneLabel }) => (
        <CallBand
          title={title}
          description={description}
          quoteLabel={quoteLabel}
          phoneLabel={phoneLabel}
        />
      ),
    },

    ServicesBlock: {
      label: "Grille de services",
      fields: {
        heading: { type: "text", label: "Titre de la section" },
        intro: { type: "textarea", label: "Introduction" },
        items: {
          type: "array",
          label: "Prestations",
          arrayFields: {
            title: { type: "text", label: "Nom du service" },
            text: { type: "textarea", label: "Description" },
            image: { type: "text", label: "Chemin de l'image" },
            alt: { type: "text", label: "Texte alternatif de l'image" },
          },
          defaultItemProps: {
            title: "Nouveau service",
            text: "Décrivez cette prestation.",
            image: "/images/services/particuliers.jpg",
            alt: "Illustration du service",
          },
          getItemSummary: (item) => item.title || "Nouveau service",
        },
      },
      defaultProps: {
        heading: "Nos services",
        intro: "Découvrez nos prestations de déménagement et de manutention.",
        items: serviceItems,
      },
      render: ({ heading, intro, items }) => (
        <section className="section">
          <div className="wrap">
            <div className="intro">
              <h2>{heading}</h2>
              <p>{intro}</p>
            </div>
            <div className="services">
              {items.map((item, index) => (
                <article key={`${item.title}-${index}`}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={900}
                    height={600}
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ),
    },

    ClientsBlock: {
      label: "Logos des clients",
      fields: {
        heading: { type: "text", label: "Titre de la section" },
        items: {
          type: "array",
          label: "Liste des clients",
          arrayFields: {
            name: { type: "text", label: "Nom du client" },
            file: {
              type: "text",
              label: "Nom du fichier du logo (sans extension)",
            },
            w: { type: "number", label: "Largeur de référence", min: 1 },
            h: { type: "number", label: "Hauteur de référence", min: 1 },
          },
          defaultItemProps: {
            name: "Nouveau client",
            file: "ooredoo",
            w: 234,
            h: 50,
          },
          getItemSummary: (item) => item.name || "Nouveau client",
        },
      },
      defaultProps: {
        heading: "Ils nous font confiance",
        items: clientLogoItems,
      },
      render: ({ heading, items }) => (
        <section className="section wrap">
          <div className="intro">
            <h2>{heading}</h2>
          </div>
          <ul className="clients">
            {items.map((item, index) => (
              <li key={`${item.file}-${index}`}>
                <Image
                  src={`/images/clients/${item.file}.png`}
                  alt={item.name}
                  width={item.w}
                  height={item.h}
                />
              </li>
            ))}
          </ul>
        </section>
      ),
    },

    StrengthsBlock: {
      label: "Points forts",
      fields: {
        heading: { type: "text", label: "Titre accessible de la section" },
        items: {
          type: "array",
          label: "Points forts",
          arrayFields: {
            term: { type: "text", label: "Titre du point fort" },
            text: { type: "textarea", label: "Description" },
          },
          defaultItemProps: {
            term: "Nouveau point fort",
            text: "Décrivez ce point fort.",
          },
          getItemSummary: (item) => item.term || "Nouveau point fort",
        },
      },
      defaultProps: {
        heading: "Nos points forts",
        items: aboutStrengths,
      },
      render: ({ heading, items }) => (
        <section className="section wrap">
          <h2 className="sr-only">{heading}</h2>
          <dl className="strengths">
            {items.map((item, index) => (
              <div key={`${item.term}-${index}`}>
                <dt>{item.term}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ),
    },

    TestimonialBlock: {
      label: "Témoignage client",
      fields: {
        quote: { type: "textarea", label: "Témoignage" },
        author: { type: "text", label: "Nom du client" },
        role: { type: "text", label: "Fonction et date" },
        attestationSrc: { type: "text", label: "Chemin du document" },
        attestationAlt: { type: "text", label: "Description du document" },
        previewLabel: { type: "text", label: "Texte du lien pour agrandir" },
        dialogLabel: { type: "text", label: "Titre accessible du document" },
      },
      defaultProps: {
        quote:
          "L’entreprise DEMFAST a accompli un déménagement qu’on lui a confié, avec un professionnalisme dont nous sommes très satisfaits.",
        author: "Riccardo Cabassa",
        role: "Directeur général de Trevi Algérie, mars 2015",
        attestationSrc: "/images/attestation-trevi.jpg",
        attestationAlt:
          "Attestation de bonne exécution signée par Riccardo Cabassa, directeur général de Trevi Algérie, à Alger le 2 mars 2015",
        previewLabel: "Lire l’attestation en grand",
        dialogLabel: "Attestation de bonne exécution",
      },
      render: ({
        quote,
        author,
        role,
        attestationSrc,
        attestationAlt,
        previewLabel,
        dialogLabel,
      }) => (
        <section className="section section--tint">
          <figure className="wrap quote">
            <Attestation
              src={attestationSrc}
              alt={attestationAlt}
              previewLabel={previewLabel}
              dialogLabel={dialogLabel}
            />
            <blockquote>
              <p>« {quote} »</p>
            </blockquote>
            <figcaption>
              <strong>{author}</strong>
              <span>{role}</span>
            </figcaption>
          </figure>
        </section>
      ),
    },

    GalleryBlock: {
      label: "Galerie photos",
      fields: {
        heading: { type: "text", label: "Titre de la section" },
        intro: { type: "textarea", label: "Introduction" },
        photos: {
          type: "array",
          label: "Photographies",
          arrayFields: {
            src: { type: "text", label: "Chemin de l'image" },
            caption: { type: "text", label: "Légende" },
          },
          defaultItemProps: {
            src: "/images/album/019.jpg",
            caption: "Nouvelle photographie",
          },
          getItemSummary: (item) => item.caption || "Photo sans légende",
        },
      },
      defaultProps: {
        heading: "Notre dépôt, nos véhicules, notre matériel",
        intro: "Touchez une photo pour l’agrandir.",
        photos: galleryPhotos,
      },
      render: ({ heading, intro, photos }) => (
        <section className="section section--tint">
          <div className="wrap">
            <div className="intro">
              <h2>{heading}</h2>
              <p>{intro}</p>
            </div>
            <Album photos={photos} />
          </div>
        </section>
      ),
    },
  },
};

export const initialData = {
  root: {},
  content: [
    {
      type: "HeroBlock",
      props: {
        id: "hero-1",
        title: "Déménagez en toute tranquillité",
        description:
          "Déménagement national et international, pour les particuliers et les entreprises. Disponible 7 jours sur 7.",
        image: "/images/album/018.jpg",
        imageAlt: "Camion de déménagement DEMFAST garé dans une rue",
        quoteLabel: "Demander un devis gratuit",
        phoneLabel: "Appeler le 0560 93 43 43",
      },
    },
    {
      type: "FormulaMoverBlock",
      props: {
        id: "formula-mover-1",
        heading: "Qui porte quoi ? Vous décidez.",
        description: "Trois formules, selon ce que vous préférez faire vous-même.",
        rougeName: rougeFormula.name,
        rougePromise: rougeFormula.promise,
        rougeSummary: rougeFormula.summary,
        bleuName: bleuFormula.name,
        bleuPromise: bleuFormula.promise,
        bleuSummary: bleuFormula.summary,
        blancheName: blancheFormula.name,
        blanchePromise: blancheFormula.promise,
        blancheSummary: blancheFormula.summary,
      },
    },
    {
      type: "HeadingBlock",
      props: {
        id: "heading-1",
        title: "Bienvenue chez DEMFAST",
      },
    },
    {
      type: "TextBlock",
      props: {
        id: "text-1",
        text: "Votre partenaire pour un déménagement sans stress.",
      },
    },
    {
      type: "ServicesBlock",
      props: {
        id: "services-1",
        heading: "Nos services",
        intro:
          "Une équipe de professionnels à la longue expérience, avec un savoir-faire acquis en Europe, vous accompagne dans vos déménagements et aménagements.",
        items: serviceItems,
      },
    },
    {
      type: "ClientsBlock",
      props: {
        id: "clients-1",
        heading: "Ils nous font confiance",
        items: clientLogoItems,
      },
    },
    {
      type: "TestimonialBlock",
      props: {
        id: "testimonial-1",
        quote:
          "L’entreprise DEMFAST a accompli un déménagement qu’on lui a confié, avec un professionnalisme dont nous sommes très satisfaits.",
        author: "Riccardo Cabassa",
        role: "Directeur général de Trevi Algérie, mars 2015",
        attestationSrc: "/images/attestation-trevi.jpg",
        attestationAlt:
          "Attestation de bonne exécution signée par Riccardo Cabassa, directeur général de Trevi Algérie, à Alger le 2 mars 2015",
        previewLabel: "Lire l’attestation en grand",
        dialogLabel: "Attestation de bonne exécution",
      },
    },
    {
      type: "GalleryBlock",
      props: {
        id: "gallery-1",
        heading: "Notre dépôt, nos véhicules, notre matériel",
        intro: "Touchez une photo pour l’agrandir.",
        photos: galleryPhotos,
      },
    },
    {
      type: "ButtonBlock",
      props: {
        id: "button-1",
        label: "Demander un devis",
        href: "/contact",
      },
    },
    {
      type: "CallBandBlock",
      props: {
        id: "callband-1",
        title: "Parlons de votre déménagement",
        description:
          "Devis et conseils gratuits, avec une prise en charge totale de vos biens et mobiliers.",
        quoteLabel: "Demander un devis gratuit",
        phoneLabel: "Appeler le 0560 93 43 43",
      },
    },
  ],
};

export const aboutData = {
  root: {},
  content: [
    {
      type: "PageHeadBlock",
      props: {
        id: "about-head",
        title: "Le déménagement est notre métier",
        description:
          "Nous mettons à votre disposition nos compétences et notre expérience pour étudier, planifier et réaliser tout projet de déménagement jusqu’à son terme. Nous menons à bonne fin toute opération que vous choisissez de nous confier.",
        photo: "/images/album/009.jpg",
        alt: "Entrée du dépôt DEMFAST, portes ouvertes",
      },
    },
    {
      type: "StrengthsBlock",
      props: {
        id: "about-strengths",
        heading: "Nos points forts",
        items: aboutStrengths,
      },
    },
    {
      type: "GalleryBlock",
      props: {
        id: "about-gallery",
        heading: "Notre dépôt, nos véhicules, notre matériel",
        intro: "Touchez une photo pour l’agrandir.",
        photos: galleryPhotos,
      },
    },
    {
      type: "CallBandBlock",
      props: {
        id: "about-callband",
        title: "Parlons de votre déménagement",
        description:
          "Devis et conseils gratuits, avec une prise en charge totale de vos biens et mobiliers.",
        quoteLabel: "Demander un devis gratuit",
        phoneLabel: "Appeler le 0560 93 43 43",
      },
    },
  ],
};
