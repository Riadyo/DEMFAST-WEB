
import { company } from "@/lib/content";

export type ContactInfoProps = {
  heading?: string;
  phone?: string;
  phoneHref?: string;
  availability?: string;
  email?: string;
  street?: string;
  city?: string;
  mapQuery?: string;
  mapLinkLabel?: string;
};

export default function ContactInfo({
  heading = "Nous joindre directement",
  phone = company.phone,
  phoneHref = company.phoneHref,
  availability = "Disponible 7 j / 7",
  email = company.email,
  street = company.street,
  city = company.city,
  mapQuery = "N° 191 Bis, lot Bois des Cars 2, Dely Ibrahim, Alger",
  mapLinkLabel = "Ouvrir dans Google Maps",
}: ContactInfoProps = {}) {
  const query = encodeURIComponent(mapQuery);

  return (
    <aside className="contact__info">
      <h2>{heading}</h2>

      <p className="contact__phone">
        <a href={phoneHref}>{phone}</a>
      </p>

      <p>{availability}</p>

      <p>
        <a href={`mailto:${email}`}>{email}</a>
      </p>

      <address>
        {street}
        <br />
        {city}
      </address>

      <iframe
        title="Plan dâ€™accÃ¨s Ã  DEMFAST"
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
          {mapLinkLabel}
        </a>
      </p>
    </aside>
  );
}
