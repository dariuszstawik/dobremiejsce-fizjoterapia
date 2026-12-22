"use client";

import { useEffect, useRef, useState } from "react";

// H1 z łukiem podkreślenia o szerokości najdłuższej linii nagłówka (jak w makiecie).
// Przed pomiarem (i bez JS) łuk ma 88% szerokości.
export default function HeroTitle({ children }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => {
      const range = document.createRange();
      range.selectNodeContents(el);
      const lines = [...range.getClientRects()].map((r) => r.width);
      const w = Math.ceil(Math.max(0, ...lines));
      if (w) setWidth(w);
    };

    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <h1 ref={ref} className="text-h1 text-ink-heading text-balance">
        {children}
      </h1>
      <svg
        viewBox="0 0 700 20"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="mt-3 block h-4 max-w-full"
        style={{ width: width ? `${width}px` : "88%" }}
      >
        <path
          d="M3 15 Q330 -6 697 15"
          fill="none"
          stroke="#FFC08C"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>
    </>
  );
}
