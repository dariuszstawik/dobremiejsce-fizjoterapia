// Pozycja listy: nazwa, opis (czas trwania) i cena w pigułce albo link do pobrania pliku.
// Używana w cenniku (/cennik) i w dokumentach (/informacje-dla-pacjenta).
export default function PricingLi({ title, description, price, download, href }) {
  return (
    <li className="flex items-center justify-between gap-4 py-4">
      <div className="min-w-0">
        <h3 className="font-semibold leading-snug text-ink">{title}</h3>
        {description && <p className="mt-0.5 text-sm text-ink-muted">{description}</p>}
      </div>

      {price && (
        <span className="shrink-0 whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-sm font-bold tabular-nums text-ink ring-1 ring-line-cream">
          {price}
        </span>
      )}

      {download && (
        <a
          href={href}
          className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover hover:text-white"
        >
          {download}
          {/* kilka przycisków „pobierz” na stronie – czytnik ekranu dostaje nazwę pliku */}
          <span className="sr-only">: {title?.trim()} (PDF)</span>
        </a>
      )}
    </li>
  );
}
