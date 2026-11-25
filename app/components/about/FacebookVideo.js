"use client";

import { useState } from "react";
import { IconBrandFacebook, IconPlayerPlayFilled } from "@tabler/icons-react";

// Fasada filmu z Facebooka: iframe (i cookies Facebooka) ładuje się dopiero po kliknięciu.
export default function FacebookVideo({ src, url, title = "Film o Dobrym Miejscu" }) {
  const [active, setActive] = useState(false);

  return (
    <div className="relative aspect-[267/476] w-[267px] max-w-full justify-self-center overflow-hidden rounded-card bg-ink shadow-[0_18px_40px_rgba(80,40,20,.14)]">
      {active ? (
        <iframe
          title={title}
          src={src}
          width="267"
          height="476"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          className="block h-full w-full border-0"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center text-white">
          <button
            type="button"
            onClick={() => setActive(true)}
            className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-accent text-white shadow-cta transition-colors hover:bg-accent-hover"
            aria-label={`Odtwórz: ${title}`}
          >
            <IconPlayerPlayFilled size={30} aria-hidden="true" />
          </button>
          <p className="text-base font-semibold">{title}</p>
          <p className="text-[13px] leading-snug text-white/80">
            Po kliknięciu film wczyta się z Facebooka, który może zapisać pliki cookies.
          </p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 text-[13px] text-white underline underline-offset-2 hover:text-blush"
          >
            <IconBrandFacebook size={16} stroke={1.75} aria-hidden="true" />
            Zobacz na Facebooku
          </a>
        </div>
      )}
    </div>
  );
}
