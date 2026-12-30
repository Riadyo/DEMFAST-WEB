
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { album } from "@/lib/content";

export type AlbumPhoto = {
  src: string;
  caption: string;
};

const defaultPhotos: AlbumPhoto[] = album.map((photo) => ({
  src: `/images/album/${photo.id}.jpg`,
  caption: photo.caption,
}));

export default function Album({
  photos = defaultPhotos,
}: {
  photos?: AlbumPhoto[];
} = {}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [thumb, setThumb] = useState("");

  const photo = index === null ? null : photos[index] ?? null;

  const step = (direction: number) => {
    if (photos.length === 0) return;

    setThumb("");
    setIndex((current) =>
      current === null
        ? current
        : (current + direction + photos.length) % photos.length
    );
  };

  useEffect(() => {
    if (photo && !dialog.current?.open) {
      dialog.current?.showModal();
    } else if (!photo && dialog.current?.open) {
      dialog.current.close();
    }
  }, [photo]);

  return (
    <>
      <ul className="album">
        {photos.map((p, i) => (
          <li key={`${p.src}-${i}`}>
            <button
              type="button"
              onClick={(e) => {
                setThumb(
                  e.currentTarget.querySelector("img")?.currentSrc ?? ""
                );
                setIndex(i);
              }}
              aria-label={`Agrandir : ${p.caption}`}
            >
              <Image
                src={p.src}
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
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            dialog.current?.close();
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {photo && (
          <figure key={`${photo.src}-${index}`}>
            <Image
              src={photo.src}
              alt={photo.caption}
              width={1182}
              height={886}
              sizes="(max-width: 1100px) 94vw, 1088px"
              style={{
                backgroundImage: thumb ? `url(${thumb})` : undefined,
              }}
            />

            <figcaption>
              <span aria-live="polite">{photo.caption}</span>

              <span className="lightbox__controls">
                <button type="button" onClick={() => step(-1)}>
                  Précédente
                </button>
                <button type="button" onClick={() => step(1)}>
                  Suivante
                </button>
                <button
                  type="button"
                  onClick={() => dialog.current?.close()}
                >
                  Fermer
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
