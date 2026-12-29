import type { Metadata } from "next";
import Link from "next/link";
import CallBand from "@/components/CallBand";
import PageHead from "@/components/PageHead";
import { formulas, taskLabel, tasks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nos formules de déménagement",
  description:
    "Rouge, bleu ou blanche : comparez les trois formules DEMFAST et choisissez ce que vous nous confiez. Devis gratuit.",
  alternates: { canonical: "/formules" },
};

export default function Formules() {
  return (
    <>
      <PageHead
        title="Trois formules, du tout compris au plus économique"
        photo="/images/album/011.jpg"
        alt="Cartons DEMFAST empilés sur des palettes"
      >
        Nous vous assurons un accompagnement professionnel tout au long de votre déménagement.
      </PageHead>

      <section className="section wrap">
        <div className="plans">
          {formulas.map((f) => (
            <article key={f.id} className="plan" data-formula={f.id}>
              <header>
                <h2>Formule {f.name.toLowerCase()}</h2>
                <p>{f.promise}</p>
              </header>
              <div className="plan__body">
                <h3>Nous assurons</h3>
                <ul>
                  {tasks
                    .filter((t) => !f.client.includes(t.id))
                    .map((t) => <li key={t.id}>{taskLabel(t.id, false)}</li>)}
                </ul>
                <h3>Vous vous occupez de</h3>
                {f.client.length ? (
                  <ul className="plan__client">
                    {f.client.map((id) => <li key={id}>{taskLabel(id, true)}</li>)}
                  </ul>
                ) : (
                  <p>Rien, on s’occupe de tout.</p>
                )}
              </div>
              <Link className="btn" href={`/contact?formule=${f.id}`}>
                Choisir la formule {f.name.toLowerCase()}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <CallBand />
    </>
  );
}
