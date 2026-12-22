import Image from "next/image";
import { CONTACT } from "@/app/data/site";
import HeroTitle from "./HeroTitle";

const IMG_ALT =
  "Fizjoterapeutka masuje plecy uśmiechniętego niemowlęcia leżącego na brzuszku";

// Hero strony głównej wg makiety strona-glowna-v6.
// ≥ 1024px: dwie kolumny (tekst wyrównany do kontenera, zdjęcie do prawej krawędzi ekranu),
// wysokość clamp(580px, 100svh − nagłówek, 960px). Poniżej: zdjęcie pod tekstem.
// Jak w kodzie makiety używamy hero-img.webp na wszystkich szerokościach
// (hero-img-mobile.webp ma tylko 339px i jest rozmyty na tabletach i ekranach retina).
export default function Hero() {
  return (
    <section className="relative grid items-center overflow-hidden bg-hero-peach lg:h-[clamp(580px,calc(100svh-100px),960px)] lg:grid-cols-[minmax(0,1fr)_min(39vw,760px)] lg:gap-x-[clamp(64px,8vw,180px)]">
      <div className="flex max-w-[720px] flex-col items-start px-gutter pb-8 pt-10 lg:max-w-[calc(640px+max(24px,(100vw-1160px)/2+24px))] lg:pb-[2vh] lg:pl-[max(24px,calc((100vw-1160px)/2+24px))] lg:pr-0 lg:pt-0">
        <HeroTitle>Dobre Miejsce dla rozwoju Twojego dziecka</HeroTitle>

        <p className="mt-[22px] max-w-[60ch] text-[clamp(17px,1.1vw,20px)] leading-[1.6] text-ink-lead text-pretty">
          Fizjoterapia dzieci, neurologopedia, integracja sensoryczna i
          osteopatia – 15 specjalistów pod jednym dachem. Pomagamy od pierwszych
          dni życia aż po wiek nastoletni.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 self-stretch">
          <a
            href={CONTACT.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[clamp(56px,3.9vw,72px)] flex-none items-center whitespace-nowrap rounded-full bg-accent px-[clamp(28px,1.8vw,36px)] text-[clamp(18px,1.15vw,22px)] font-semibold text-white shadow-cta-hover transition-colors hover:bg-accent-hover hover:text-white"
          >
            Umów wizytę
          </a>
          <p className="text-base leading-normal text-ink-lead">
            <span className="whitespace-nowrap">
              Nie wiesz, od czego zacząć?
            </span>
            <br />
            <a
              href={CONTACT.phoneHref}
              className="whitespace-nowrap font-bold text-link hover:text-link-hover hover:underline"
            >
              Zadzwoń: {CONTACT.phone}
            </a>
          </p>
        </div>
      </div>

      <div className="relative w-full max-w-[560px] justify-self-end self-stretch lg:max-w-none">
        <Image
          src="/hero-img.webp"
          alt={IMG_ALT}
          width={624}
          height={636}
          priority
          fetchPriority="high"
          sizes="(min-width: 1024px) min(39vw, 760px), min(100vw - 48px, 560px)"
          className="block h-auto w-full object-contain object-right lg:h-full"
        />
      </div>
    </section>
  );
}
