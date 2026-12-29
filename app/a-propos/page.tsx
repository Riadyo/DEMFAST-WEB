import type { Metadata } from "next";
import Album from "@/components/Album";
import CallBand from "@/components/CallBand";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "DEMFAST étudie, planifie et réalise votre projet de déménagement jusqu’à son terme. Découvrez notre dépôt, nos véhicules et notre matériel.",
  alternates: { canonical: "/a-propos" },
};

const strengths = [
  ["Disponibilité", "Nous sommes joignables et à votre service 7 jours sur 7."],
  ["Qualité", "Une équipe expérimentée, avec un savoir-faire acquis en Europe."],
  ["Garantie", "Le confort et la sécurité de vos biens, tout au long du déménagement."],
];

export default function About() {
  return (
    <>
      <PageHead
        title="Le déménagement est notre métier"
        photo="/images/album/009.jpg"
        alt="Entrée du dépôt DEMFAST, portes ouvertes"
      >
        Nous mettons à votre disposition nos compétences et notre expérience pour étudier, planifier et réaliser tout projet de déménagement jusqu’à son terme. Nous menons à bonne fin toute opération que vous choisissez de nous confier.
      </PageHead>

      <section className="section wrap">
        <h2 className="sr-only">Nos points forts</h2>
        <dl className="strengths">
          {strengths.map(([term, text]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="intro">
            <h2>Notre dépôt, nos véhicules, notre matériel</h2>
            <p>Touchez une photo pour l’agrandir.</p>
          </div>
          <Album />
        </div>
      </section>

      <CallBand />
    </>
  );
}
