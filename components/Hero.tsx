
import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/content";

export type HeroProps = {
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  quoteLabel?: string;
  phoneLabel?: string;
};

export default function Hero({
  title = "Déménagez en toute tranquillité",
  description =
    "Déménagement national et international, pour les particuliers et les entreprises. Disponible 7 jours sur 7.",
  image = "/images/album/018.jpg",
  imageAlt = "Camion de déménagement DEMFAST garé dans une rue",
  quoteLabel = "Demander un devis gratuit",
  phoneLabel = `Appeler le ${company.phone}`,
}: HeroProps = {}) {
  return (
    <section className="hero">
      <div className="hero__text">
        <h1>{title}</h1>

        <p>{description}</p>

        <div className="actions">
          <Link className="btn btn--white" href="/contact">
            {quoteLabel}
          </Link>

          <a className="btn btn--ghost" href={company.phoneHref}>
            {phoneLabel}
          </a>
        </div>
      </div>

      <div className="hero__photo">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 60vw"
        />
      </div>
    </section>
  );
}
