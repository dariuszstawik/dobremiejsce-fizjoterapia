"use client";

import { useState } from "react";
import { IconMap } from "@tabler/icons-react";

// Fasada mapy Google: iframe (i cookies Google) ładuje się dopiero po kliknięciu.
export default function MapFacade({ src, title = "Mapa dojazdu do Dobrego Miejsca", address }) {
  const [active, setActive] = useState(false);

  return (
    <div className="min-h-[360px] overflow-hidden rounded-[24px] bg-[#FFE0C2]">
      {active ? (
        <iframe
          title={title}
          src={src}
          loading="lazy"
          className="block h-full min-h-[360px] w-full border-0"
        />
      ) : (
        <div className="flex h-full min-h-[360px] flex-col items-center justify-center gap-4 p-8 text-center">
          <span
            aria-hidden="true"
            className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-white text-accent shadow-[0_3px_8px_rgba(120,60,20,.12)]"
          >
            <IconMap size={30} stroke={1.5} />
          </span>
          <p className="max-w-[300px] text-[15px] text-ink-lead text-pretty">
            {address}
          </p>
          <button
            type="button"
            onClick={() => setActive(true)}
            className="inline-flex h-12 items-center rounded-full bg-white px-6 font-semibold text-link shadow-card transition-colors hover:bg-accent hover:text-white"
          >
            Pokaż mapę
          </button>
          <p className="max-w-[300px] text-[13px] text-ink-lead">
            Mapa wczyta się z Google, które może zapisać pliki cookies.
          </p>
        </div>
      )}
    </div>
  );
}
