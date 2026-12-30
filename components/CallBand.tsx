
import Link from "next/link";
import { company } from "@/lib/content";

type CallBandProps = {
  title?: string;
  description?: string;
  quoteLabel?: string;
  phoneLabel?: string;
};

export default function CallBand({
  title = "Parlons de votre déménagement",
  description = "Devis et conseils gratuits, avec une prise en charge totale de vos biens et mobiliers.",
  quoteLabel = "Demander un devis gratuit",
  phoneLabel = `Appeler le ${company.phone}`,
}: CallBandProps = {}) {
  return (
    <section className="call-band">
      <div className="wrap call-band__row">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>

        <div className="actions">
          <Link className="btn btn--white" href="/contact">
            {quoteLabel}
          </Link>

          <a className="btn btn--ghost" href={company.phoneHref}>
            {phoneLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
