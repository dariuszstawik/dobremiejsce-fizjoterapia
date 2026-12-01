import Image from "next/image";
import {
  IconCheck,
  IconClock,
  IconInfoCircle,
  IconMapPin,
  IconPhone,
  IconRoute,
} from "@tabler/icons-react";
import { CONTACT } from "@/app/data/site";
import { FOUNDERS } from "@/app/data/home";
import {
  ABOUT_FOUNDER_TEXTS,
  ABOUT_TEAM_INTRO,
  ABOUT_TEAM_OTHERS,
  CARE_LIST,
  DIRECTIONS_URL,
  MAP_EMBED_SRC,
  OPENING_HOURS,
} from "@/app/data/about";
import { ButtonLink, Container, Section, SectionHeading } from "@/app/components/ui";
import TeamTeaser from "@/app/components/home/TeamTeaser";

// Strona O nas wg makiety o-nas-v2 – sekcje 6–9 (+ „Zobacz nasz gabinet” – zapowiedź galerii).

// Zdjęcia w zapowiedzi galerii – inne niż już pokazane na O nas
const GALLERY_TEASER = [
  { src: "/galeria/wejscie-do-gabinetu.webp", alt: "Wejście do gabinetu z podświetlanym napisem Dobre Miejsce" },
  { src: "/galeria/sala-terapii-2.webp", alt: "Sala terapii z regałem, piłką i fotelem przy oknie" },
  { src: "/galeria/sala-terapii-3.webp", alt: "Sala terapii z fotelami, piłkami i pufą" },
  { src: "/galeria/gabinet-z-lezanka-1.webp", alt: "Gabinet z leżanką terapeutyczną i stolikiem" },
];

// 5a. „Zobacz nasz gabinet” – 4 zdjęcia z nowego gabinetu + „Zobacz galerię” (kremowe; rozdziela
//     dwie białe sekcje „Jak pracujemy” i „Obejmujemy opieką dzieci”)
export function AboutGalleryTeaser() {
  return (
    <Section tone="cream" aria-labelledby="galeria-tytul">
      <SectionHeading
        id="galeria-tytul"
        eyebrow="Galeria"
        title="Zobacz nasz gabinet"
        // łącznik niełamliwy (U+2011) – nazwa ulicy nie rozdziela się na telefonie
        intro="Zdjęcia nowego gabinetu przy ul. Waltera‑Jankego 48/1."
        className="mb-[clamp(32px,4vw,48px)]"
      />
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {GALLERY_TEASER.map((p) => (
          <li key={p.src}>
            <Image
              src={p.src}
              alt={p.alt}
              width={1600}
              height={1068}
              sizes="(min-width: 1160px) 270px, (min-width: 1024px) 25vw, calc(50vw - 30px)"
              className="aspect-[4/3] w-full rounded-card object-cover"
            />
          </li>
        ))}
      </ul>
      <div className="mt-[clamp(28px,4vw,40px)] flex justify-center">
        <ButtonLink href="/galeria" size="lg">
          Zobacz galerię&nbsp;<span aria-hidden="true">→</span>
        </ButtonLink>
      </div>
    </Section>
  );
}


// 6. „Obejmujemy opieką dzieci:” – lista z ptaszkami, notka o dorosłych, zdjęcie (białe)
export function AboutCareList() {
  return (
    <section aria-labelledby="opieka-lista-tytul" className="bg-white">
      <Container className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-center gap-[clamp(40px,6vw,88px)] py-section">
        <div className="flex flex-col gap-6">
          <SectionHeading
            id="opieka-lista-tytul"
            eyebrow="Dobre Miejsce w Katowicach"
            title="Obejmujemy opieką dzieci:"
            align="left"
          />
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-x-7 gap-y-3">
            {CARE_LIST.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-base leading-[1.45] text-ink">
                <IconCheck
                  size={20}
                  stroke={2}
                  aria-hidden="true"
                  className="mt-px flex-none text-brand"
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="rounded-card bg-cream px-[22px] py-4 text-[15px] text-ink-body text-pretty">
            <b className="font-semibold text-ink">Przyjmujemy też dorosłych</b>: osteopatia,
            neurologopedia (m.in. porażenie nerwu twarzowego), trening dla kobiet w ciąży i po
            porodzie.
          </p>
        </div>
        <Image
          // wycinek z _DSC6451 (810×900, proporcje ramki) – terapeuta z dzieckiem na równoważni
          src="/about/sala-ruchowa-kadr.webp"
          alt="Fizjoterapeuta z dzieckiem podczas ćwiczeń na równoważni w sali ruchowej"
          width={810}
          height={900}
          sizes="(min-width: 900px) 480px, calc(100vw - 48px)"
          className="aspect-[.9] w-full max-w-[480px] justify-self-center object-cover object-[50%_50%]"
          style={{ borderRadius: "44% 56% 40% 60% / 58% 42% 58% 42%" }}
        />
      </Container>
    </section>
  );
}

// 7. „Nasz zespół” – ta sama sekcja co na stronie głównej, z tekstami z makiety O nas (kremowe)
export function AboutTeam() {
  const founders = FOUNDERS.map((f) => ({ ...f, ...ABOUT_FOUNDER_TEXTS[f.name] }));
  return (
    <TeamTeaser
      eyebrow="Dobre Miejsce"
      title="Nasz zespół"
      founders={founders}
      othersText={ABOUT_TEAM_OTHERS}
      intro={ABOUT_TEAM_INTRO}
    />
  );
}

// 8. „Rejestracja” – zdjęcie, tekst, „Umów wizytę”, telefon (białe)
export function AboutRegistration() {
  return (
    <Section
      tone="white"
      aria-labelledby="rejestracja-tytul"
      containerClassName="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-center gap-[clamp(40px,6vw,88px)]"
    >
      <Image
        src="/about/poczekalnia.webp"
        alt="Poczekalnia gabinetu z kanapą"
        width={1600}
        height={1068}
        // zdjęcie 3:2 w kwadratowej ramce – wyświetlane ok. 1,5× szerzej niż ramka
        sizes="(min-width: 900px) 690px, calc((100vw - 48px) * 1.5)"
        className="aspect-square w-full max-w-[460px] justify-self-center object-cover object-[45%_60%]"
        style={{ borderRadius: "52% 48% 62% 38% / 40% 54% 46% 60%" }}
      />
      <div className="flex max-w-[540px] flex-col gap-4">
        <SectionHeading
          id="rejestracja-tytul"
          eyebrow="Dobre Miejsce w Katowicach"
          title="Rejestracja"
          align="left"
        />
        <p className="text-base text-ink-body text-pretty">
          Wizyty umawiamy telefonicznie: {CONTACT.phone} lub przez system rezerwacji online.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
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
      </div>
    </Section>
  );
}

function ContactItem({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3.5">
      <Icon size={24} stroke={1.75} aria-hidden="true" className="mt-0.5 flex-none text-brand" />
      <div>
        <dt className="text-sm text-ink-muted">{label}</dt>
        <dd className="mt-0.5 text-[17px] font-semibold leading-[1.45] text-ink">{children}</dd>
      </div>
    </div>
  );
}

// 9. „Jak do nas trafić” – zmiana adresu, adres/telefon/godziny, mapa (kremowe)
export function AboutContact() {
  return (
    <section id="kontakt" aria-labelledby="kontakt-tytul" className="bg-cream">
      <Container className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-stretch gap-[clamp(32px,5vw,64px)] py-[clamp(64px,7vw,96px)]">
        <div className="flex flex-col gap-6">
          <SectionHeading
            id="kontakt-tytul"
            eyebrow="Kontakt"
            title="Jak do nas trafić"
            align="left"
          />
          <div className="flex items-start gap-3 rounded-2xl bg-white px-5 py-4 shadow-[inset_0_0_0_1.5px_#FF6E41]">
            <IconInfoCircle
              size={22}
              stroke={1.75}
              aria-hidden="true"
              className="mt-px flex-none text-accent"
            />
            <p className="text-[15px] leading-normal text-ink-lead text-pretty">
              <strong className="font-semibold text-ink">Zmieniliśmy adres.</strong> Gabinet działa
              teraz pod nowym adresem w Katowicach.
            </p>
          </div>
          <dl className="flex flex-col gap-5">
            <ContactItem icon={IconMapPin} label="Adres">
              ul. Gen. Zygmunta Waltera-Jankego 48/1
              <br />
              40-612 Katowice
            </ContactItem>
            <ContactItem icon={IconPhone} label="Telefon">
              <a href={CONTACT.phoneHref} className="text-ink hover:text-accent hover:underline">
                {CONTACT.phone}
              </a>
            </ContactItem>
            <ContactItem icon={IconClock} label="Godziny otwarcia">
              {OPENING_HOURS}
            </ContactItem>
          </dl>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-3">
            <ButtonLink href={CONTACT.bookingUrl} size="lg">
              Umów wizytę
            </ButtonLink>
            <ButtonLink href={DIRECTIONS_URL} variant="secondary" size="lg" className="!px-6">
              <IconRoute size={20} stroke={1.75} aria-hidden="true" />
              Wyznacz trasę
            </ButtonLink>
          </div>
        </div>
        {/* mapa Google wyświetlana od razu (decyzja, punkt 74) */}
        <iframe
          title="Mapa dojazdu do Dobrego Miejsca – ul. Waltera-Jankego 48/1, Katowice"
          src={MAP_EMBED_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block h-full min-h-[360px] w-full rounded-[24px] border-0 bg-[#FFE0C2]"
        />
      </Container>
    </section>
  );
}
