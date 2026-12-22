import { IconPhone } from "@tabler/icons-react";
import Gallery from "../components/gallery";
import { ButtonLink, Container, Eyebrow } from "../components/ui";
import { CONTACT } from "../data/site";
import { GALLERY_GROUPS } from "../data/gallery";

const DESCRIPTION =
  "Zdjęcia gabinetu Dobre Miejsce przy ul. Waltera-Jankego 48/1 w Katowicach: wejście, sale terapii, sala integracji sensorycznej i poczekalnia.";

export const metadata = {
  title: "Galeria | Dobre Miejsce",
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Galeria | Dobre Miejsce",
    description: DESCRIPTION,
    url: "https://dobremiejsce-fizjoterapia.pl/galeria",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/galeria/sala-si.webp",
        width: 1600,
        height: 1068,
        alt: "Sala integracji sensorycznej w gabinecie Dobre Miejsce",
      },
    ],
  },
};

export default function GaleriaPage() {
  return (
    <section className="bg-white">
      <Container className="pb-section pt-[clamp(32px,4.5vw,56px)]">
        <header className="mb-10">
          <Eyebrow>Dobre Miejsce w Katowicach</Eyebrow>
          <h1 className="mt-2 text-h1-sub text-ink-heading">Galeria</h1>
          <p className="mt-[18px] max-w-[68ch] text-[clamp(17px,1.1vw,19px)] leading-[1.6] text-ink-lead text-pretty">
            Zdjęcia gabinetu przy ul. Waltera-Jankego 48/1 w Katowicach. Kliknij zdjęcie, żeby je
            powiększyć.
          </p>
        </header>

        <Gallery groups={GALLERY_GROUPS} />

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <ButtonLink href={CONTACT.bookingUrl} size="lg">
            Umów wizytę
          </ButtonLink>
          <a
            href={CONTACT.phoneHref}
            className="flex min-h-11 items-center gap-1.5 whitespace-nowrap font-semibold text-ink hover:text-accent"
          >
            <IconPhone size={18} stroke={1.75} aria-hidden="true" className="text-brand" />
            {CONTACT.phone}
          </a>
        </div>
      </Container>
    </section>
  );
}
