"use client";

import { useId, useState } from "react";
import { IconChevronDown } from "@tabler/icons-react";
import cx from "@/app/components/ui/cx";

// Akordeon FAQ: przyciski z aria-expanded/aria-controls, pierwsze pytanie otwarte.
// Odpowiedzi zostają w HTML (atrybut hidden), więc są widoczne dla wyszukiwarek.
export default function FaqAccordion({ items }) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <div className="flex flex-col border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-faq-${i}`;
        return (
          <div key={item.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 py-3.5 text-left text-base font-semibold text-ink"
              >
                {item.q}
                <IconChevronDown
                  size={20}
                  stroke={2}
                  aria-hidden="true"
                  className={cx(
                    "flex-none text-brand transition-transform duration-200",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
            </h3>
            <p
              id={panelId}
              hidden={!isOpen}
              className="pb-5 pr-8 text-[15px] text-ink-body text-pretty"
            >
              {item.a}
            </p>
          </div>
        );
      })}
    </div>
  );
}
