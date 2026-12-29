"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, nav } from "@/lib/content";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap site-header__row">
        <Link href="/" className="site-header__logo" onClick={() => setOpen(false)}>
          <Image src="/images/logo.png" alt="DEMFAST, accueil" width={416} height={95} priority />
        </Link>
        <a className="btn site-header__call" href={company.phoneHref}>Appeler</a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Fermer" : "Menu"}
        </button>
        <nav id="menu" className="site-nav" data-open={open} aria-label="Navigation principale">
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a className="site-nav__phone" href={company.phoneHref}>{company.phone}</a>
          <Link className="btn site-nav__quote" href="/contact" onClick={() => setOpen(false)}>
            Devis gratuit
          </Link>
        </nav>
      </div>
    </header>
  );
}
