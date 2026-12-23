import { IconPhone } from "@tabler/icons-react";
import PricelistWithSearch from "../components/pricelist-with-search";
import { ButtonLink, Container, Eyebrow } from "../components/ui";
import { CONTACT } from "../data/site";

export const metadata = {
  title: "Cennik | Dobre Miejsce",
  description: "Cennik usług fizjoterapii dzieci w Katowicach",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Cennik | Dobre Miejsce",
    description: "Cennik usług fizjoterapii dzieci w Katowicach",
    url: "https://dobremiejsce-fizjoterapia.pl/cennik",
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

// Cennik – kategorie i pozycje (dane bez zmian; wyszukiwarka w PricelistWithSearch)
const pricelistData = [
  {
    category: "Fizjoterapia dzieci małe Kamila Włodarczyk",
    items: [
      {
        title: "Wizyta diagnostyczna/kontrolna dziecka do 2 r.ż.",
        description: "1h",
        price: "250 zł",
      },
      {
        title: "Terapia",
        description: "45 min",
        price: "200 zł",
      },
      {
        title: "Terapia oddechowa noworodków / niemowląt",
        description: "45 min",
        price: "200 zł",
      },

      {
        title: "Pakiet 5 wizyt",
        description: "45 min",
        price: "950 zł (zamiast 1000 zł)",
      },
      {
        title: "Pakiet 10 wizyt",
        description: "45 min",
        price: "1900 zł (zamiast 2000 zł)",
      },
    ],
  },

  {
    category: "Fizjoterapia dzieci małe Martyna Cesarczyk",
    items: [
      {
        title: "Wizyta diagnostyczna/kontrolna dziecka do 2 r.ż.",
        description: "1h",
        price: "250 zł",
      },
      {
        title: "Terapia",
        description: "45 min",
        price: "200 zł",
      },

      {
        title: "Pakiet 5 wizyt",
        description: "45 min",
        price: "950 zł (zamiast 1000 zł)",
      },
      {
        title: "Pakiet 10 wizyt",
        description: "45 min",
        price: "1900 zł (zamiast 2000 zł)",
      },
    ],
  },

  {
    category: "Fizjoterapia dzieci mniejsze",
    items: [
      {
        title: "Wizyta diagnostyczna/kontrolna dziecka do 2 r.ż.",
        description:
          "Terapeuci neurorozwojowi: Katarzyna, Ola, Julia i Anna, 1h",
        price: "230 zł",
      },
      {
        title: "Terapia dzieci przed 2 r.ż.",
        description: "45 min",
        price: "180 zł",
      },
      {
        title: "Pakiet 5 wizyt",
        description: "45 min",
        price: "875 zł (zamiast 900 zł)",
      },
      {
        title: "Pakiet 10 wizyt",
        description: "45 min",
        price: "1750 zł (zamiast 1800 zł)",
      },
    ],
  },
  {
    category: "Fizjoterapia dzieci większe",
    items: [
      {
        title: "Diagnostyka i Terapia Zoga Wady Postawy",
        description: "Dla dzieci od 4 roku życia, 1h 45 min",
        price: "350 zł",
      },
      {
        title: "Terapia Integracji Sensorycznej",
        description:
          "Terapia dla dzieci od  1 roku życia. Przed rozpoczęciem terapii zaleca się przeprowadzenie diagnozy SI, 45 min",
        price: "180 zł",
      },
      {
        title: "Diagnoza SI (dwa spotkania)",
        description: "55 min",
        price: "510 zł",
      },
      {
        title: "Terapia ortopedyczna/okołooperacyjna",
        description: "45 min",
        price: "180 zł",
      },
      {
        title: "Wykonanie wkładek korekcyjnych IGLI",
        description: "1h",
        price: "550 zł",
      },
      {
        title: "Terapia dzieci po 2 r.ż.",
        description: "45min",
        price: "180 zł",
      },
      {
        title: "Wizyta diagnostyczna/kontrolna dziecko od 2 r.ż.",
        description: "1h",
        price: "230 zł",
      },
      {
        title: "Diagnoza i terapia skolioz metodą FITS",
        description: "1h",
        price: "230 zł",
      },
    ],
  },
  {
    category: "Osteopatia dzieci i dorosłych",
    items: [
      {
        title: "Terapia osteopatyczna – Michał Matuszak",
        description: "40 min",
        price: "230 zł",
      },
      {
        title: "Terapia osteopatyczna – Michał Handzlik",
        description: "1h",
        price: "250 zł",
      },
    ],
  },
  {
    category: "Neurologopeda Sabina Szober",
    items: [
      {
        title: "I wizyta pilna( 0 - 3 m.ż.) - diagnoza / terapia",
        description: "1h 45 min",
        price: "350 zł",
      },
      {
        title: "I wizyta ( 0 - 1 r.ż. ) - diagnoza / terapia",
        description: "1h 45 min",
        price: "350 zł",
      },
      {
        title: "I wizyta (inne) - diagnoza",
        description: "1h 45 min, tel. 607230876",
        price: "350 zł",
      },
      {
        title: "I wizyta (porażenie nerwu twarzowego)",
        description: "1h 45 min",
        price: "350 zł",
      },
      {
        title: "Terapia neurologopedyczna",
        description: "1h",
        price: "250 zł",
      },
      {
        title: "Terapia neurologopedyczna",
        description: "1h 15 min",
        price: "300 zł",
      },
      {
        title: "Terapia neurologopedyczna",
        description: "1h 30 min",
        price: "350 zł",
      },
      {
        title: "Terapia nerwu twarzowego",
        description: "1h 15 min",
        price: "300 zł",
      },
    ],
  },
  {
    category: "Neurologopeda Kaja Smoleńska-Ożóg",
    items: [
      {
        title: "Diagnoza neurologopedyczna (dzieci od 0-1r.ż.)",
        description: "1h 30 min",
        price: "250 zł",
      },
      {
        title: "Diagnoza neurologopedyczna (dzieci/dorośli)",
        description: "1h",
        price: "220 zł",
      },
      {
        title:
          "Kolejna wizyta/konsultacja neurologopedyczna (kontrolna wizyta po odbytej diagnozie neurologopedycznej)",
        description: "1h",
        price: "190 zł",
      },
      {
        title: "Terapia neurologopedyczna",
        description: "30 min",
        price: "130 zł",
      },
      {
        title: "Terapia neurologopedyczna",
        description: "45 min",
        price: "150 zł",
      },
      {
        title: "Terapia nerwu twarzowego",
        description: "1h 30 min",
        price: "250 zł",
      },
    ],
  },
  {
    category: "Logopedia Aleksandra Frączek",
    items: [
      {
        title:
          "Diagnoza logopedyczna/ pierwsza wizyta (Dzieci od 3 r.ż., młodzież, dorośli)",
        description: "1h 15 min",
        price: "220 zł",
      },
      { title: "Terapia logopedyczna", description: "30 min", price: "150 zł" },
      { title: "Terapia logopedyczna", description: "45 min", price: "160 zł" },
      // Do potwierdzenia, czy usługa jest aktualna:
      // { title: "Terapia logopedyczna", description: "1h", price: "180 zł" },
      {
        title: "Opinia logopedyczna",
        description: "Czas na wydanie – tydzień",
        price: "100 zł (pierwszorazowa, kolejne – bezpłatnie)",
      },
    ],
  },
  {
    category: "Psycholog dziecięcy",
    items: [
      {
        title: "Diagnoza psycholog dziecięcy",
        description: "50 min",
        price: "220 zł",
      },
      {
        title: "Terapia psychologiczna dla dzieci",
        description: "50 min",
        price: "180 zł",
      },
    ],
  },
  {
    category: "Trening personalny dla dzieci i dorosłych",
    items: [
      {
        title: "Trening personalny dla kobiet w ciąży",
        description: "1h",
        price: "180 zł",
      },
      {
        title: "Trening personalny dla kobiet po porodzie",
        description: "trening można rozpocząć 4-6 tygodni po porodzie, 1h",
        price: "180 zł",
      },
      {
        title: "Trening personalny dla dzieci",
        description: "45 min",
        price: "150 zł",
      },
    ],
  },
  {
    category: "Dokumentacja",
    items: [
      {
        title: "Wystawienie specjalistycznej opinii",
        price: "50 zł",
      },
    ],
  },
];

export default function Cennik() {
  return (
    <section className="bg-white">
      <Container className="pb-section pt-[clamp(32px,4.5vw,56px)]">
        <div className="mx-auto max-w-[800px]">
          <header className="mb-8">
            <Eyebrow>Dobre Miejsce – fizjoterapia dzieci</Eyebrow>
            <h1 className="mt-2 text-h1-sub text-ink-heading">Cennik usług*</h1>
          </header>

          <PricelistWithSearch sections={pricelistData} />

          <p className="mt-8 rounded-card border border-line-cream bg-cream p-5 text-sm leading-relaxed text-ink-body sm:p-6">
            * Pacjent może odwołać wizytę (zmienić jej termin) na 24 godziny
            przed umówioną godziną wizyty. W przypadku odwołania (zmiany
            terminu) wizyty po tym terminie, Podmiot Leczniczy jest uprawniony
            do dochodzenia od pacjenta równowartości wizyty odwołanej
            (zmienionej) po terminie, chyba że inny pacjent umówił się na wizytę
            odwołaną lub zmienioną. Podmiot Leczniczy może zrezygnować z
            dochodzenia należności wymienionej w zdaniu poprzednim w przypadku
            gdy pacjent wykaże, że niedotrzymanie terminu odwołania (zmiana
            terminu) wizyty jest następstwem działania siły wyższej (nagłej
            choroby, wypadku losowego itp.).
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <ButtonLink href={CONTACT.bookingUrl} size="lg">
              Umów wizytę w serwisie Booksy
            </ButtonLink>
            <a
              href={CONTACT.phoneHref}
              className="flex min-h-11 items-center gap-1.5 whitespace-nowrap font-semibold text-ink hover:text-accent"
            >
              <IconPhone
                size={18}
                stroke={1.75}
                aria-hidden="true"
                className="text-brand"
              />
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
