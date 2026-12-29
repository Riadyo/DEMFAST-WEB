"use client";

import Image from "next/image";
import { useRef } from "react";

const scan = {
  src: "/images/attestation-trevi.jpg",
  width: 1642,
  height: 2330,
  alt: "Attestation de bonne exécution signée par Riccardo Cabassa, directeur général de Trevi Algérie, à Alger le 2 mars 2015",
};

export default function Attestation() {
  const dialog = useRef<HTMLDialogElement>(null);

  function open() {
    const d = dialog.current;
    if (!d) return;
    d.showModal();
    // Le haut de la feuille est vide : on ouvre directement sur le titre
    d.scrollTop = d.scrollHeight * 0.17;
  }

  return (
    <>
      <button type="button" className="attestation" onClick={open}>
        <Image {...scan} sizes="(max-width: 900px) 90vw, 480px" />
        <span>Lire l’attestation en grand</span>
      </button>
      <dialog
        ref={dialog}
        className="lightbox lightbox--document"
        aria-label="Attestation de bonne exécution"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className="lightbox__bar">
          <a href={scan.src} target="_blank">Ouvrir l’image</a>
          <button type="button" onClick={() => dialog.current?.close()}>Fermer</button>
        </div>
        <Image {...scan} sizes="(max-width: 900px) 94vw, 832px" />
      </dialog>
    </>
  );
}
