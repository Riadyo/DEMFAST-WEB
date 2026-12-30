
import type { Data } from "@puckeditor/core";

import FormulaPlans from "@/components/FormulaPlans";
import { puckConfig as baseConfig } from "@/lib/puck/config";
import { formulas } from "@/lib/content";

type FormulaPlansBlockProps = {
  id: string;
  rougeName?: string;
  rougePromise?: string;
  bleuName?: string;
  bleuPromise?: string;
  blancheName?: string;
  blanchePromise?: string;
};

const rouge = formulas.find((formula) => formula.id === "rouge")!;
const bleu = formulas.find((formula) => formula.id === "bleu")!;
const blanche = formulas.find((formula) => formula.id === "blanche")!;

const formulaPlansBlock = {
  label: "Cartes des formules",
  fields: {
    rougeName: {
      type: "text" as const,
      label: "Nom de la formule rouge",
    },
    rougePromise: {
      type: "text" as const,
      label: "Promesse de la formule rouge",
    },
    bleuName: {
      type: "text" as const,
      label: "Nom de la formule bleue",
    },
    bleuPromise: {
      type: "text" as const,
      label: "Promesse de la formule bleue",
    },
    blancheName: {
      type: "text" as const,
      label: "Nom de la formule blanche",
    },
    blanchePromise: {
      type: "text" as const,
      label: "Promesse de la formule blanche",
    },
  },
  defaultProps: {
    rougeName: rouge.name,
    rougePromise: rouge.promise,
    bleuName: bleu.name,
    bleuPromise: bleu.promise,
    blancheName: blanche.name,
    blanchePromise: blanche.promise,
  },
  render: ({
    rougeName,
    rougePromise,
    bleuName,
    bleuPromise,
    blancheName,
    blanchePromise,
  }: FormulaPlansBlockProps) => (
    <FormulaPlans
      rougeName={rougeName}
      rougePromise={rougePromise}
      bleuName={bleuName}
      bleuPromise={bleuPromise}
      blancheName={blancheName}
      blanchePromise={blanchePromise}
    />
  ),
};

export const puckConfig = {
  ...baseConfig,
  components: {
    ...baseConfig.components,
    FormulaPlansBlock: formulaPlansBlock,
  },
};

export const formulesData: Data = {
  root: {},
  content: [
    {
      type: "PageHeadBlock",
      props: {
        id: "formules-head",
        title: "Trois formules, du tout compris au plus économique",
        description:
          "Nous vous assurons un accompagnement professionnel tout au long de votre déménagement.",
        photo: "/images/album/011.jpg",
        alt: "Cartons DEMFAST empilés sur des palettes",
      },
    },
    {
      type: "FormulaPlansBlock",
      props: {
        id: "formules-plans",
        rougeName: rouge.name,
        rougePromise: rouge.promise,
        bleuName: bleu.name,
        bleuPromise: bleu.promise,
        blancheName: blanche.name,
        blanchePromise: blanche.promise,
      },
    },
    {
      type: "CallBandBlock",
      props: {
        id: "formules-callband",
        title: "Parlons de votre déménagement",
        description:
          "Devis et conseils gratuits, avec une prise en charge totale de vos biens et mobiliers.",
        quoteLabel: "Demander un devis gratuit",
        phoneLabel: "Appeler le 0560 93 43 43",
      },
    },
  ],
};
