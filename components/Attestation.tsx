
"use client";

import Image from "next/image";
import { useRef } from "react";

export type AttestationProps = {
  src?: string;
  alt?: string;
  previewLabel?: string;
  dialogLabel?: string;
};

export default function Attestation({
  src = "/images/attestation-trevi.jpg",
  alt = "Attestation de bonne exécution signée par Riccardo Cabassa, directeur général de Trevi Algérie, à Alger le 2 mars 2015",
  previewLabel = "Lire l’attestation en grand",
  dialogLabel = "Attestation de bonne exécution",
}: AttestationProps = {}) {
  const dialog = useRef<HTMLDialogElement>(null);

  const scan = {
    src,
    width: 1642,
    height: 2330,
    alt,
  };

  function open() {
    const d = dialog.current;
    if (!d) return;

    d.showModal();
    d.scrollTop = d.scrollHeight * 0.17;
  }

  return (
    <>
      <button type="button" className="attestation" onClick={open}>
        <Image {...scan} sizes="(max-width: 900px) 90vw, 480px" />
        <span>{previewLabel}</span>
      </button>

      <dialog
        ref={dialog}
        className="lightbox lightbox--document"
        aria-label={dialogLabel}
        onClick={(e) =>
          e.target === e.currentTarget && dialog.current?.close()
        }
      >
        <div className="lightbox__bar">
          <a href={scan.src} target="_blank" rel="noopener noreferrer">
            Ouvrir l’image
          </a>

          <button type="button" onClick={() => dialog.current?.close()}>
            Fermer
          </button>
        </div>

        <Image {...scan} sizes="(max-width: 900px) 94vw, 832px" />
      </dialog>
    </>
  );
}
