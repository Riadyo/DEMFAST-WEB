import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Attestation from "@/components/Attestation";
import CallBand from "@/components/CallBand";
import FormulaMover from "@/components/FormulaMover";
import { clients, company, services } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__text">
          <h1>Déménagez en toute tranquillité</h1>
          <p>
            Déménagement national et international, pour les particuliers et les entreprises.
            Disponible 7 jours sur 7.
          </p>
          <div className="actions">
            <Link className="btn btn--white" href="/contact">Demander un devis gratuit</Link>
            <a className="btn btn--ghost" href={company.phoneHref}>Appeler le {company.phone}</a>
          </div>
        </div>
        <div className="hero__photo">
          <Image
            src="/images/album/018.jpg"
            alt="Camion de déménagement DEMFAST garé dans une rue"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 60vw"
          />
        </div>
      </section>

      <section className="section wrap">
        <FormulaMover />
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="intro">
            <h2>Nos services</h2>
            <p>
              Une équipe de professionnels à la longue expérience, avec un savoir-faire acquis en
              Europe, vous accompagne dans vos déménagements et aménagements.
            </p>
          </div>
          <ul className="services">
            {services.map((s) => (
              <li key={s.title}>
                <Image
                  src={s.image}
                  alt={s.alt}
                  width={848}
                  height={565}
                  sizes="(max-width: 700px) 100vw, 600px"
                />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section wrap">
        <div className="intro">
          <h2>Ils nous font confiance</h2>
        </div>
        <ul className="clients">
          {clients.map((c) => (
            <li key={c.file}>
              <Image src={`/images/clients/${c.file}.png`} alt={c.name} width={c.w} height={c.h} />
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--tint">
        <figure className="wrap quote">
          <Attestation />
          <blockquote>
            <p>
              « L’entreprise DEMFAST a accompli un déménagement qu’on lui a confié, avec un
              professionnalisme dont nous sommes très satisfaits. »
            </p>
          </blockquote>
          <figcaption>
            <strong>Riccardo Cabassa</strong>
            <span>Directeur général de Trevi Algérie, mars 2015</span>
          </figcaption>
        </figure>
      </section>

      <CallBand />
    </>
  );
}
