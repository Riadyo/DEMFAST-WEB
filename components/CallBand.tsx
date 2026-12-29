import Link from "next/link";
import { company } from "@/lib/content";

export default function CallBand() {
  return (
    <section className="call-band">
      <div className="wrap call-band__row">
        <div>
          <h2>Parlons de votre déménagement</h2>
          <p>Devis et conseils gratuits, avec une prise en charge totale de vos biens et mobiliers.</p>
        </div>
        <div className="actions">
          <Link className="btn btn--white" href="/contact">Demander un devis gratuit</Link>
          <a className="btn btn--ghost" href={company.phoneHref}>Appeler le {company.phone}</a>
        </div>
      </div>
    </section>
  );
}
