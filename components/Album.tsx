"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { album } from "@/lib/content";

export default function Album() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [thumb, setThumb] = useState("");
  const photo = index === null ? null : album[index];
  const step = (d: number) => {
    setThumb("");
    setIndex((i) => (i === null ? i : (i + d + album.length) % album.length));
  };

  useEffect(() => {
    if (photo && !dialog.current?.open) dialog.current?.showModal();
  }, [photo]);

  return (
    <>
      <ul className="album">
        {album.map((p, i) => (
          <li key={p.id}>
            <button type="button" onClick={(e) => {
                setThumb(e.currentTarget.querySelector("img")?.currentSrc ?? "");
                setIndex(i);
              }} aria-label={`Agrandir : ${p.caption}`}>
              <Image
                src={`/images/album/${p.id}.jpg`}
                alt=""
                width={1182}
                height={886}
                sizes="(max-width: 700px) 50vw, (max-width: 1240px) 33vw, 610px"
              />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Album photo"
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {photo && (
          <figure key={photo.id}>
            <Image
              src={`/images/album/${photo.id}.jpg`}
              alt={photo.caption}
              width={1182}
              height={886}
              sizes="(max-width: 1100px) 94vw, 1088px"
              // La vignette déjà chargée s'affiche en attendant la grande image
              style={{ backgroundImage: `url(${thumb})` }}
            />
            <figcaption>
              <span aria-live="polite">{photo.caption}</span>
              <span className="lightbox__controls">
                <button type="button" onClick={() => step(-1)}>Précédente</button>
                <button type="button" onClick={() => step(1)}>Suivante</button>
                <button type="button" onClick={() => dialog.current?.close()}>Fermer</button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
