import { IconPhone } from "@tabler/icons-react";
import PricingLi from "../components/pricing-li";
import { ButtonLink, Container, Eyebrow } from "../components/ui";
import { CONTACT } from "../data/site";

export const metadata = {
  title: "Informacje dla pacjenta | Dobre Miejsce",
  description: "Dokumenty i regulaminy",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Informacje dla pacjenta | Dobre Miejsce",
    description: "Dokumenty i regulaminy",
    url: "https://dobremiejsce-fizjoterapia.pl/informacje-dla-pacjenta",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/dobremiejsce009.jpg",
        width: 1200,
        height: 800,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function InformacjeDlaPacjenta() {
  return (
    <section className="bg-white">
      <Container className="pb-section pt-[clamp(32px,4.5vw,56px)]">
        <div className="mx-auto max-w-[800px]">
          <header className="mb-8">
            <Eyebrow>Dobre Miejsce – fizjoterapia dzieci</Eyebrow>
            <h1 className="mt-2 text-h1-sub text-ink-heading">Informacje dla pacjenta</h1>
          </header>

          <div className="rounded-card bg-cream px-5 py-2 sm:px-6">
            <ul className="m-0 flex list-none flex-col divide-y divide-line-cream p-0">
              <PricingLi
                title="Wyciąg z regulaminu organizacyjnego"
                download="pobierz"
                headingLevel={2}
                href="/regulamin-wyciag.pdf"
              />
              <PricingLi
                title=" Informacja o prawach pacjenta"
                download="pobierz"
                headingLevel={2}
                href="/informacja-prawa-pacjenta.pdf"
              />
            </ul>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <ButtonLink href={CONTACT.bookingUrl} size="lg">
              Umów wizytę w serwisie Booksy
            </ButtonLink>
            <a
              href={CONTACT.phoneHref}
              className="flex min-h-11 items-center gap-1.5 whitespace-nowrap font-semibold text-ink hover:text-accent"
            >
              <IconPhone size={18} stroke={1.75} aria-hidden="true" className="text-brand" />
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
