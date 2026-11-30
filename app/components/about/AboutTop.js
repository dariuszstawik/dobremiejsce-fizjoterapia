import Image from "next/image";
import Link from "next/link";
import { IconHomeHeart, IconStairsUp, IconUserHeart } from "@tabler/icons-react";
import { CONTACT } from "@/app/data/site";
import { ABOUT_INTRO, CARE_PHOTOS, HISTORY, VALUES } from "@/app/data/about";
import {
  ButtonLink,
  Card,
  Container,
  Eyebrow,
  IconTile,
  Section,
  SectionHeading,
  cx,
} from "@/app/components/ui";

// Strona O nas wg makiety o-nas-v2 – sekcje 1–5.

// 1. Intro: H1, wstęp, „Umów wizytę”, szerokie zdjęcie (tło białe)
export function AboutIntro() {
  return (
    <section className="bg-white">
      <Container className="flex flex-col items-start pb-[clamp(56px,7vw,96px)] pt-[clamp(40px,5vw,64px)]">
        <h1 className="text-h1-sub text-ink-heading">Poznaj Dobre Miejsce</h1>
        <p className="mt-[18px] max-w-[68ch] text-[clamp(17px,1.1vw,19px)] leading-[1.6] text-ink-lead text-pretty">
          {ABOUT_INTRO}
        </p>
        <ButtonLink href={CONTACT.bookingUrl} className="mt-6 !px-6">
          Umów wizytę
        </ButtonLink>
        <Image
          src="/about/zajecia-z-dziecmi.webp"
          alt="Dwie fizjoterapeutki podczas zajęć z niemowlęciem i małymi dziećmi w sali terapii"
          width={1600}
          height={1068}
          priority
          fetchPriority="high"
          sizes="(min-width: 1160px) 1112px, calc(100vw - 48px)"
          className="mt-[clamp(32px,3.5vw,44px)] aspect-[2.3] w-full rounded-card object-cover object-[50%_6%]"
        />
      </Container>
    </section>
  );
}

function HistoryTile({ label, value, text, highlighted }) {
  return (
    <Card
      className={cx(
        "flex flex-col gap-2 px-6 py-[22px]",
        highlighted && "shadow-[inset_0_0_0_1.5px_#FF6E41]",
      )}
    >
      <Eyebrow>{label}</Eyebrow>
      <p className="text-[28px] font-bold leading-[1.1] text-ink">{value}</p>
      <p className="text-[15px] text-ink-body text-pretty">{text}</p>
    </Card>
  );
}

// 2. „Jak zmieniło się Dobre Miejsce” – tekst, kafelki „Na początku” / „Dziś”, zdjęcie (kremowe)
//    (wcześniej film z Facebooka – zastąpiony zdjęciem, bo miał charakter reklamowy; punkt 69)
export function AboutHistory() {
  return (
    <Section
      tone="cream"
      aria-labelledby="historia-tytul"
      containerClassName="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-[clamp(40px,6vw,88px)] !py-[clamp(64px,7vw,96px)]"
    >
      <div className="flex max-w-[560px] flex-col gap-6">
        <SectionHeading
          id="historia-tytul"
          eyebrow="Dobre Miejsce"
          title="Jak zmieniło się Dobre Miejsce"
          align="left"
        />
        <p className="text-base text-ink-body text-pretty">{HISTORY.text}</p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-4">
          <HistoryTile {...HISTORY.then} />
          <HistoryTile {...HISTORY.now} highlighted />
        </div>
      </div>
      <Image
        src="/about/przed-gabinetem.webp"
        alt="Dwie fizjoterapeutki Dobrego Miejsca przed budynkiem gabinetu"
        width={1600}
        height={1068}
        // zdjęcie 3:2 w ramce 4:5 – wyświetlane ok. 1,9× szerzej niż ramka (inaczej jest rozmyte)
        sizes="(min-width: 900px) 790px, calc((100vw - 48px) * 1.9)"
        className="aspect-[4/5] w-full max-w-[420px] justify-self-center object-cover object-[43%_50%]"
        style={{ borderRadius: "46% 54% 42% 58% / 40% 44% 56% 60%" }}
      />
    </Section>
  );
}

// Link w tekście: kolor linku + brzoskwiniowe podkreślenie (jak w makiecie)
function TextLink({ href, children }) {
  return (
    <Link
      href={href}
      className="font-semibold text-link underline decoration-underline decoration-2 underline-offset-[3px] hover:text-link-hover"
    >
      {children}
    </Link>
  );
}

// 3. „Czym się zajmujemy” – zdjęcie + 3 akapity z linkami do usług (białe)
export function AboutApproach() {
  return (
    <Section
      tone="white"
      aria-labelledby="podejscie-tytul"
      containerClassName="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-center gap-[clamp(40px,6vw,88px)]"
    >
      <Image
        src="/about/dm8.jpg"
        alt="Niemowlę bawiące się na macie w gabinecie"
        width={1080}
        height={810}
        sizes="(min-width: 900px) 500px, calc(100vw - 48px)"
        className="aspect-[1.2] w-full max-w-[500px] justify-self-center object-cover object-[40%_50%]"
        style={{ borderRadius: "44% 56% 40% 60% / 58% 42% 58% 42%" }}
      />
      <div className="flex max-w-[560px] flex-col gap-4 text-base text-ink-body">
        <SectionHeading
          id="podejscie-tytul"
          eyebrow="Dobre Miejsce"
          title="Czym się zajmujemy"
          align="left"
        />
        <p className="text-pretty">
          W Dobrym Miejscu prowadzimy terapię dzieci od pierwszych dni
          życia aż po wiek nastoletni. W pracy zajmujemy się głównie{" "}
          <TextLink href="/rehabilitacja-wczesniakow">rehabilitacją wcześniaków</TextLink> i{" "}
          <TextLink href="/rehabilitacja-noworodkow">
            niemowląt z zaburzeniami napięcia mięśniowego
          </TextLink>
          . W zespole pracują fizjoterapeutki z doświadczeniem pracy na oddziale intensywnej terapii
          noworodka. Prowadzimy diagnostykę rozwoju niemowląt metodą{" "}
          <TextLink href="/diagnostyka-hine">HINE</TextLink> i ocenę ruchów ogólnych metodą{" "}
          <TextLink href="/diagnostyka-metoda-prechtla">Prechtla</TextLink>.
        </p>
        <p className="text-pretty">
          Prowadzimy diagnozę i terapię{" "}
          <TextLink href="/terapia-si-w-katowicach">integracji sensorycznej</TextLink>. Wspieramy
          prawidłowy rozwój postawy ciała poprzez{" "}
          <TextLink href="/terapia-wad-postawy-u-dzieci">terapię wad postawy</TextLink>,{" "}
          <TextLink href="/terapia-wad-postawy-u-dzieci">terapię skolioz FITS</TextLink> i{" "}
          <TextLink href="/wkladki-ortopedyczne-igli-junior">dobór wkładek ortopedycznych</TextLink>
          , a dla starszych dzieci i nastolatków prowadzimy{" "}
          <TextLink href="/terapia-ortopedyczna">fizjoterapię ortopedyczną i sportową</TextLink>.
        </p>
        <p className="text-pretty">
          W zespole są też <TextLink href="/neurologopeda-katowice">neurologopedki</TextLink> i{" "}
          <TextLink href="/neurologopeda-katowice">logopedka</TextLink>,{" "}
          <TextLink href="/osteopata-dzieciecy">osteopaci</TextLink>,{" "}
          <TextLink href="/psycholog-dzieciecy">psycholog dziecięcy</TextLink> oraz{" "}
          <TextLink href="/trener-personalny-dla-dzieci">trenerka</TextLink>. Specjaliści konsultują
          się ze sobą, a terapia zawsze uwzględnia indywidualne potrzeby małego pacjenta i jest
          prowadzona w przyjaznej, pełnej ciepła atmosferze.
        </p>
      </div>
    </Section>
  );
}

// 4. „Opieka od pierwszych dni życia” – wstęp + 3 zdjęcia w organicznych kształtach (kremowe)
export function AboutCare() {
  return (
    <Section tone="cream" aria-labelledby="opieka-tytul">
      <SectionHeading
        id="opieka-tytul"
        eyebrow="Dobre Miejsce w Katowicach"
        title="Opieka od pierwszych dni życia"
        intro="Przyjmujemy dzieci od pierwszych dni życia. Terapia prowadzona jest w formie zabawy."
        introClassName="max-w-[600px]"
        className="mb-[clamp(40px,5vw,56px)]"
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] items-center gap-6">
        {CARE_PHOTOS.map((p) => (
          <Image
            key={p.src}
            src={p.src}
            alt={p.alt}
            width={p.width}
            height={p.height}
            // zdjęcia 3:2 w kwadratowej ramce – wyświetlane ok. 1,5× szerzej niż ramka
            sizes="(min-width: 900px) 540px, calc((100vw - 48px) * 1.5)"
            className="aspect-square w-full object-cover"
            style={{ objectPosition: p.pos, borderRadius: p.radius }}
          />
        ))}
      </div>
    </Section>
  );
}

const VALUE_ICONS = {
  indywidualnie: IconUserHeart,
  plan: IconStairsUp,
  rodzina: IconHomeHeart,
};

// 5. „Jak pracujemy” – 3 karty wartości + „Umów wizytę” (białe)
export function AboutValues() {
  return (
    <Section tone="white" aria-labelledby="wartosci-tytul">
      <SectionHeading
        id="wartosci-tytul"
        eyebrow="Dobre Miejsce w Katowicach"
        title="Jak pracujemy"
        intro="Diagnozujemy i ustalamy plan terapii tak, by była dostosowana do konkretnego dziecka. Tam, gdzie to możliwe, dołączamy elementy zabawy."
        introClassName="max-w-[600px]"
        className="mb-12"
      />
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-x-7 gap-y-9">
        {VALUES.map((v) => (
          <li key={v.key} className="flex flex-col gap-3">
            <IconTile
              icon={VALUE_ICONS[v.key]}
              size="wide"
              framed
              stroke={1}
              iconClassName="h-[clamp(48px,4.4vw,64px)] w-[clamp(48px,4.4vw,64px)]"
              className="mb-2"
            />
            <h3 className="text-lg font-bold leading-[1.3] text-ink">{v.title}</h3>
            <p className="text-[15px] text-ink-body text-pretty">{v.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex justify-center">
        <ButtonLink href={CONTACT.bookingUrl} size="lg">
          Umów wizytę
        </ButtonLink>
      </div>
    </Section>
  );
}
