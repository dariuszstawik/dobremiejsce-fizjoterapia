import Image from "next/image";
import Link from "next/link";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@tabler/icons-react";
import { ButtonLink, Container, Eyebrow, Section } from "../components/ui";
import { CONTACT } from "../data/site";

const DESCRIPTION =
  "Kontakt z gabinetem fizjoterapii dziecięcej Dobre Miejsce w Katowicach: ul. Waltera-Jankego 48/1, tel. 577 611 464, rezerwacja online w Booksy.";

export const metadata = {
  title: "Kontakt | Dobre Miejsce",
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Kontakt | Dobre Miejsce",
    description: DESCRIPTION,
    url: "https://dobremiejsce-fizjoterapia.pl/kontakt",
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

// mapa Google jak na starej stronie – wyświetlana od razu (decyzja: punkt 68)
const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2553.0315665212015!2d18.98675797657391!3d50.21663057154844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4716cec345b1ab97%3A0xb705708247ff707!2sGenera%C5%82a%20Zygmunta%20Waltera-Jankego%2048%2C%2040-612%20Katowice!5e0!3m2!1spl!2spl!4v1771076227782!5m2!1spl!2spl";

// Pozycja danych kontaktowych: ikona, etykieta (mała, szara) i wartość – jak w „Jak do nas trafić” na O nas
function ContactItem({ label, icon: Icon, children }) {
  return (
    <div className="flex items-start gap-3.5">
      {Icon && (
        <Icon
          size={22}
          stroke={1.75}
          aria-hidden="true"
          className="mt-0.5 flex-none text-brand"
        />
      )}
      <div className="min-w-0">
        <dt className="text-sm text-ink-muted">{label}</dt>
        <dd className="mt-0.5 text-[17px] leading-[1.45] text-ink">
          {children}
        </dd>
      </div>
    </div>
  );
}

// Link bez pogrubienia, z podkreśleniem; -my-2.5 py-2.5 – większy obszar dotyku (min. 44px).
// [overflow-wrap:anywhere] – długi e-mail łamie się tylko, gdy naprawdę się nie mieści (ekran 320px).
const LINK =
  "-my-2.5 inline-block max-w-full py-2.5 text-ink underline decoration-underline decoration-2 underline-offset-[3px] [overflow-wrap:anywhere] hover:text-link-hover";

export default function Kontakt() {
  return (
    <>
      <section className="bg-white">
        <Container className="grid items-center gap-[clamp(40px,6vw,88px)] pb-section pt-[clamp(32px,4.5vw,56px)] md2:grid-cols-[1fr_minmax(0,420px)]">
          <div className="flex min-w-0 flex-col items-start">
            <Eyebrow>Dobre Miejsce – fizjoterapia dzieci</Eyebrow>
            <h1 className="mt-2 text-h1-sub text-ink-heading">Kontakt</h1>

            <dl className="mt-8 flex w-full flex-col gap-5">
              <ContactItem label="Adres" icon={IconMapPin}>
                40-612 Katowice ul. Gen. Zygmunta Waltera Jankego 48/1
              </ContactItem>
              <ContactItem label="Telefon" icon={IconPhone}>
                <a href={CONTACT.phoneHref} className={LINK}>
                  {CONTACT.phone}
                </a>
              </ContactItem>
              <ContactItem label="Kamila Włodarczyk" icon={IconMail}>
                <a
                  href="mailto:kamilawlodarczyk.med@gmail.com"
                  className={LINK}
                >
                  kamilawlodarczyk.med@gmail.com
                </a>
              </ContactItem>
              <ContactItem label="Martyna Cesarczyk" icon={IconMail}>
                <a href="mailto:cesarczykmartyna@gmail.com" className={LINK}>
                  cesarczykmartyna@gmail.com
                </a>
              </ContactItem>
            </dl>

            <h2 className="mt-7 text-sm font-normal text-ink-muted">
              Media społecznościowe
            </h2>
            <ul className="mt-1 flex flex-col">
              <li>
                <a
                  href="https://www.facebook.com/fizjoterapiadzieci.dobremiejsce/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-3.5 text-[17px] text-ink hover:text-link-hover hover:underline"
                >
                  <IconBrandFacebook
                    size={22}
                    stroke={1.75}
                    aria-hidden="true"
                    className="text-brand"
                  />
                  Znajdź nas na Facebooku
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/dobre_miejsce_fizjoterapia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-3.5 text-[17px] text-ink hover:text-link-hover hover:underline"
                >
                  <IconBrandInstagram
                    size={22}
                    stroke={1.75}
                    aria-hidden="true"
                    className="text-brand"
                  />
                  Obserwuj nas na Instagramie
                </a>
              </li>
            </ul>

            <ButtonLink href={CONTACT.bookingUrl} size="lg" className="mt-8">
              Umów wizytę w serwisie Booksy
            </ButtonLink>
          </div>

          <figure className="mx-auto flex w-full max-w-[420px] flex-col items-center gap-4">
            <Image
              src="/kontakt-wejscie.webp"
              alt="Wejście do budynku przy ul. Waltera-Jankego 48 z tablicą Dobrego Miejsca"
              width={1600}
              height={1068}
              priority
              // zdjęcie 3:2 w kwadratowej ramce – wyświetlane ok. 1,5× szerzej niż ramka
              sizes="(min-width: 760px) 630px, calc((100vw - 48px) * 1.5)"
              // kadr kwadratowy: drzwi wejściowe i tablica z nazwami firm
              className="mx-auto aspect-square w-full max-w-[420px] object-cover object-[45%_50%]"
              style={{ borderRadius: "48% 52% 44% 56% / 38% 42% 58% 62%" }}
            />
            <figcaption className="text-center text-[15px] text-ink-body">
              <Link
                href="/galeria"
                className="inline-flex min-h-11 items-center font-semibold text-link underline decoration-underline decoration-2 underline-offset-[3px] hover:text-link-hover"
              >
                Zobacz, jak wygląda gabinet w środku&nbsp;
                <span aria-hidden="true">→</span>
              </Link>
            </figcaption>
          </figure>
        </Container>
      </section>

      <Section tone="cream" aria-labelledby="dojazd-tytul">
        <h2 id="dojazd-tytul" className="mb-8 text-h2-sm text-ink">
          Jak nas znaleźć
        </h2>
        <iframe
          title="Mapa dojazdu do Dobrego Miejsca – ul. Waltera-Jankego 48/1, Katowice"
          src={MAP_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block h-[clamp(320px,45vw,450px)] w-full rounded-[24px] border-0 bg-[#FFE0C2]"
        />
      </Section>
    </>
  );
}
