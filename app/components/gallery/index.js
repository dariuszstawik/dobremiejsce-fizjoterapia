"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { IconChevronLeft, IconChevronRight, IconX } from "@tabler/icons-react";

// Galeria: grupy z nagłówkami i siatką miniatur; kliknięcie otwiera podgląd na pełnym ekranie.
// Podgląd to natywny <dialog> (showModal): pułapka fokusu, Escape i blokada tła z przeglądarki.
// Strzałki ←/→ przełączają zdjęcia, kliknięcie w tło zamyka, fokus wraca na miniaturę.
export default function Gallery({ groups }) {
  const photos = useMemo(() => groups.flatMap((g) => g.photos.map((p) => ({ ...p, group: g.title }))), [groups]);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const [index, setIndex] = useState(null);

  const open = (i, e) => {
    triggerRef.current = e.currentTarget;
    setIndex(i);
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const show = useCallback((step) => setIndex((i) => (i + step + photos.length) % photos.length), [photos.length]);

  // otwarcie dialogu po ustawieniu zdjęcia
  useEffect(() => {
    const d = dialogRef.current;
    if (index !== null && d && !d.open) {
      d.showModal();
      document.body.style.overflow = "hidden";
    }
  }, [index]);

  const onClose = () => {
    document.body.style.overflow = "";
    setIndex(null);
    triggerRef.current?.focus();
  };

  const onKeyDown = (e) => {
    // pułapka fokusu (jak w menu mobilnym) – Tab krąży między przyciskami podglądu
    if (e.key === "Tab") {
      const els = [...dialogRef.current.querySelectorAll("button")];
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      show(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      show(-1);
    }
  };

  let n = -1; // numer zdjęcia w całej galerii (do podglądu)
  const current = index !== null ? photos[index] : null;

  return (
    <>
      {groups.map((group) => (
        <section key={group.id} aria-labelledby={`galeria-${group.id}`} className="mt-12 first:mt-0">
          <h2 id={`galeria-${group.id}`} className="mb-5 text-h2-sm text-ink">
            {group.title}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {group.photos.map((photo) => {
              n += 1;
              const i = n;
              return (
                <li key={photo.src}>
                  <button
                    type="button"
                    onClick={(e) => open(i, e)}
                    aria-label={`Powiększ zdjęcie: ${photo.alt}`}
                    className="group relative block aspect-[3/2] w-full overflow-hidden rounded-card bg-cream"
                  >
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      sizes="(min-width: 1160px) 360px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, calc(100vw - 48px)"
                      className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <dialog
        ref={dialogRef}
        aria-label="Podgląd zdjęcia"
        onClose={onClose}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-[#1F1B18]/90"
      >
        {current && (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-4 px-3 py-4 sm:px-20"
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Zamknij podgląd"
              className="absolute right-3 top-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-card hover:bg-blush"
            >
              <IconX size={24} stroke={2} aria-hidden="true" />
            </button>

            <figure className="flex w-full max-w-[1400px] flex-col items-center gap-3">
              <div className="relative h-[min(78vh,calc((100vw-24px)*0.667))] w-full">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <figcaption aria-live="polite" className="text-center text-[15px] text-white">
                {current.alt}
                <span className="ml-2 text-white/80">
                  ({index + 1} / {photos.length})
                </span>
              </figcaption>
            </figure>

            <div className="flex gap-3 sm:contents">
              <button
                type="button"
                onClick={() => show(-1)}
                aria-label="Poprzednie zdjęcie"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-card hover:bg-blush sm:absolute sm:left-4 sm:top-1/2 sm:-translate-y-1/2"
              >
                <IconChevronLeft size={26} stroke={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => show(1)}
                aria-label="Następne zdjęcie"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-card hover:bg-blush sm:absolute sm:right-4 sm:top-1/2 sm:-translate-y-1/2"
              >
                <IconChevronRight size={26} stroke={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
