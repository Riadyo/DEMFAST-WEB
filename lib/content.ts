
export const company = {
  name: "DEMFAST",
  url: "https://www.demfast-dz.com",
  phone: "0560 93 43 43",
  phoneIntl: "(+213) 0560 93 43 43",
  phoneHref: "tel:+213560934343",
  email: "commercial@demfast-dz.com",
  street: "N° 191 Bis, lot Bois des Cars 2",
  city: "Dely Ibrahim, Alger",
  facebook: "https://www.facebook.com/demfast.dz/",
};

export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/formules", label: "Formules" },
  { href: "/contact", label: "Contact" },
];

export const tasks = [
  { id: "materiel", label: "Fourniture du matériel" },
  { id: "mobilier", label: "Démontage et remontage du mobilier" },
  { id: "non-fragile", label: "Emballage du non fragile" },
  { id: "fragile", label: "Emballage et déballage du fragile" },
  { id: "transport", label: "Manutention et transport" },
] as const;

export type TaskId = (typeof tasks)[number]["id"];
export type FormulaId = "rouge" | "bleu" | "blanche";

export const formulas: {
  id: FormulaId;
  name: string;
  promise: string;
  summary: string;
  client: TaskId[];
}[] = [
  {
    id: "rouge",
    name: "Rouge",
    promise: "Confort maximal",
    summary: "On s’occupe de tout.",
    client: [],
  },
  {
    id: "bleu",
    name: "Bleu",
    promise: "Confort et économie",
    summary: "Vous emballez et déballez le non fragile, nous faisons le reste.",
    client: ["non-fragile"],
  },
  {
    id: "blanche",
    name: "Blanche",
    promise: "Économie maximale",
    summary: "Vous préparez vos biens, nous les transportons.",
    client: ["mobilier", "non-fragile", "fragile"],
  },
];

export const isFormula = (v: unknown): v is FormulaId =>
  formulas.some((f) => f.id === v);

/** Côté client, le non fragile est à emballer et à déballer. */
export const taskLabel = (id: TaskId, byClient: boolean) =>
  id === "non-fragile" && byClient
    ? "Emballage et déballage du non fragile"
    : tasks.find((t) => t.id === id)!.label;

export const services = [
  {
    title: "Déménagement de particuliers",
    text: "Nous vous accompagnons tout au long de votre déménagement, avec habileté, en assurant le confort et la sécurité de vos biens.",
    image: "/images/services/particuliers.jpg",
    alt: "Cartons empilés dans un salon",
  },
  {
    title: "Manutention",
    text: "Nous réalisons tout type de manutention avec rapidité et précaution, en suivant votre plan d’aménagement intérieur.",
    image: "/images/services/manutention.jpg",
    alt: "Deux déménageurs descendent un carton dans un escalier",
  },
  {
    title: "Transfert administratif et industriel",
    text: "Un déménagement d’entreprise exige une préparation minutieuse. Nous sommes présents à toutes les étapes : planification, transfert et installation.",
    image: "/images/services/entreprises.jpg",
    alt: "Bureau dont le mobilier est emballé avant un transfert",
  },
  {
    title: "Déménagement international",
    text: "Grâce à un réseau de collaborateurs internationaux, nous vous assurons un service de qualité durant toutes les phases du déménagement.",
    image: "/images/services/international.jpg",
    alt: "Camion semi-remorque sur la route",
  },
];

export const clients = [
  { name: "Ooredoo", file: "ooredoo", w: 234, h: 50 },
  { name: "Groupement PVEP, Sonatrach et PTTEP", file: "gbrs", w: 213, h: 102 },
  { name: "Aslan Yapi", file: "aslan", w: 231, h: 34 },
  { name: "Banque d’Algérie", file: "ba", w: 197, h: 51 },
  { name: "Echorouk TV", file: "echorouk", w: 198, h: 73 },
  { name: "Trevi", file: "trevi", w: 130, h: 79 },
  { name: "Ansaldo Energia", file: "ansaldo", w: 137, h: 56 },
  { name: "MLA Leasing", file: "mla", w: 120, h: 120 },
  { name: "Frigomedit", file: "frigomedit", w: 225, h: 75 },
  { name: "Sarpi", file: "sarpi", w: 194, h: 259 },
  { name: "BADR, Banque de l’agriculture et du développement rural", file: "badr", w: 388, h: 130 },
  { name: "Ambassade de Tunisie", file: "ambassade", w: 207, h: 82 },
];

export const album = [
  { id: "019", caption: "Notre camion, vu de côté" },
  { id: "009", caption: "L’entrée de notre dépôt" },
  { id: "003", caption: "Outillage, ventouses et sangles" },
  { id: "015", caption: "Stock de cartons" },
  { id: "023", caption: "Intérieur du camion : couvertures et sangles" },
  { id: "016", caption: "Caisses de protection en bois" },
  { id: "012", caption: "Diables et plateaux roulants" },
  { id: "011", caption: "Cartons et films de protection" },
  { id: "004", caption: "Le dépôt et son matériel" },
  { id: "029", caption: "Véhicule d’accompagnement" },
];
