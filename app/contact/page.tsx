import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHead from "@/components/PageHead";
import { company, isFormula } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact et devis gratuit",
  description: `Demandez votre devis de déménagement gratuit ou appelez DEMFAST au ${company.phone}, 7 jours sur 7.`,
  alternates: { canonical: "/contact" },
};

const query = encodeURIComponent("Lotissement Charbonnier, Saïd Hamdine, Bir Mourad Raïs");

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ formule?: string | string[] }>;
}) {
  const { formule } = await searchParams;

  return (
    <>
      <PageHead
        title="Demandez votre devis gratuit"
        photo="/images/album/029.jpg"
        alt="Véhicule DEMFAST garé dans une rue"
      >
        Décrivez votre déménagement et laissez-nous un numéro pour vous répondre.
      </PageHead>

      <section className="section wrap contact">
        <ContactForm key={String(formule)} formule={isFormula(formule) ? formule : ""} />
        <aside className="contact__info">
          <h2>Nous joindre directement</h2>
          <p className="contact__phone"><a href={company.phoneHref}>{company.phone}</a></p>
          <p>Disponible 7 j / 7</p>
          <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
          <address>
            {company.street}
            <br />
            {company.city}
          </address>
          <iframe
            title="Plan d’accès à DEMFAST"
            src={`https://www.google.com/maps?q=${query}&hl=fr&z=15&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${query}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ouvrir dans Google Maps
            </a>
          </p>
        </aside>
      </section>
    </>
  );
}
