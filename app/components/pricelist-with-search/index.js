"use client";

import { useEffect, useMemo, useState } from "react";
import { IconChevronDown, IconSearch, IconX } from "@tabler/icons-react";
import PricingLi from "../pricing-li";

// "Zoga" -> "zoga", "Terapia oddechowa" -> bez ogonków, żeby
// wpisanie "logopedia" znalazło "Neurologopedia", a "cwiczenia" -> "ćwiczenia"
const normalize = (text) =>
  (text ?? "")
    .toString()
    .toLowerCase()
    .replaceAll("ł", "l") // ł nie rozkłada się przez NFD
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

export default function PricelistWithSearch({ sections }) {
  const [query, setQuery] = useState("");
  const [openCategories, setOpenCategories] = useState(() => new Set());

  const terms = useMemo(
    () => normalize(query).split(/\s+/).filter(Boolean),
    [query],
  );

  const filtered = useMemo(() => {
    if (terms.length === 0) return sections;

    return sections
      .map((section) => {
        // trafienie w nazwę kategorii = pokazujemy całą kategorię
        const categoryText = normalize(section.category);
        if (terms.every((t) => categoryText.includes(t))) return section;

        const items = section.items.filter((item) => {
          const haystack = normalize(
            `${section.category} ${item.title} ${item.description ?? ""} ${item.price ?? ""}`,
          );
          return terms.every((t) => haystack.includes(t));
        });

        return items.length > 0 ? { ...section, items } : null;
      })
      .filter(Boolean);
  }, [sections, terms]);

  const resultCount = filtered.reduce((sum, s) => sum + s.items.length, 0);

  // podczas szukania rozwijamy kategorie z trafieniami, po wyczyszczeniu - zwijamy wszystko
  useEffect(() => {
    setOpenCategories(
      terms.length === 0 ? new Set() : new Set(filtered.map((s) => s.category)),
    );
  }, [terms, filtered]);

  const toggleCategory = (category) =>
    setOpenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });

  return (
    <>
      {/* Pole wyszukiwania */}
      <div className="mb-4">
        <label htmlFor="pricelist-search" className="sr-only">
          Szukaj usługi w cenniku
        </label>
        <div className="relative">
          <IconSearch
            size={20}
            stroke={1.75}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand"
          />

          <input
            id="pricelist-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj usługi, np. SI, oddechowa, wkładki..."
            // obrys #9A8F86 – kontrast 3.2:1 z białym (WCAG 1.4.11 dla pól formularza)
            className="h-12 w-full rounded-full border-[1.5px] border-[#9A8F86] bg-white pl-12 pr-12 text-base text-ink transition-colors placeholder:text-ink-muted hover:border-accent focus:border-accent [&::-webkit-search-cancel-button]:hidden"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Wyczyść wyszukiwanie"
              className="absolute right-1.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-link transition-colors hover:bg-blush"
            >
              <IconX size={18} stroke={2} aria-hidden="true" />
            </button>
          )}
        </div>

        <p aria-live="polite" className="mt-2 min-h-[1.25rem] px-4 text-sm text-ink-muted">
          {query &&
            (resultCount > 0
              ? `Znaleziono ${resultCount} ${
                  resultCount === 1
                    ? "usługę"
                    : resultCount < 5
                      ? "usługi"
                      : "usług"
                }`
              : "Brak wyników")}
        </p>
      </div>

      {/* Lista kategorii */}
      <div className="flex flex-col gap-3">
        {filtered.map((section) => (
          <details
            key={section.category}
            open={openCategories.has(section.category)}
            className="group overflow-hidden rounded-card bg-cream"
          >
            <summary
              onClick={(e) => {
                e.preventDefault();
                toggleCategory(section.category);
              }}
              className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-blush sm:px-6 [&::-webkit-details-marker]:hidden"
            >
              <h2 className="text-[17px] font-semibold leading-snug text-ink">
                {section.category}
              </h2>
              <span
                aria-hidden="true"
                className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white text-link transition-transform duration-300 group-open:rotate-180"
              >
                <IconChevronDown size={20} stroke={2} />
              </span>
            </summary>

            <div className="px-5 pb-2 sm:px-6">
              <ul className="m-0 flex list-none flex-col divide-y divide-line-cream border-t border-line-cream p-0">
                {section.items.map((item, i) => (
                  <PricingLi
                    key={i}
                    title={item.title}
                    description={item.description}
                    price={item.price}
                  />
                ))}
              </ul>
            </div>
          </details>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-card bg-blush p-6 text-center text-ink-body">
            <p className="font-semibold text-ink">Nie znaleźliśmy takiej usługi.</p>
            <p className="mt-1">
              Spróbuj innego słowa lub{" "}
              <button
                type="button"
                onClick={() => setQuery("")}
                className="font-semibold text-link underline decoration-underline decoration-2 underline-offset-[3px] hover:text-link-hover"
              >
                zobacz cały cennik
              </button>
              .
            </p>
          </div>
        )}
      </div>
    </>
  );
}
