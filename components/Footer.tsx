import Image from "next/image";
import Link from "next/link";
import { company, nav } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div>
          <Image src="/images/logo.png" alt="DEMFAST" width={416} height={95} />
          <p>Déménagement national et international</p>
        </div>
        <address>
          {company.street}
          <br />
          {company.city}
        </address>
        <p>
          <a href={company.phoneHref}>{company.phoneIntl}</a>
          <br />
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <br />
          Disponible 7 j / 7
        </p>
        <ul>
          {nav.map(({ href, label }) => (
            <li key={href}><Link href={href}>{label}</Link></li>
          ))}
          <li><a href={company.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
        </ul>
      </div>
      <p className="wrap site-footer__legal">© {new Date().getFullYear()} DEMFAST</p>
    </footer>
  );
}
