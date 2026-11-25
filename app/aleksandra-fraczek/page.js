import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title: "Aleksandra Frączek - logopeda Katowice | Dobre Miejsce",
  description:
    "Aleksandra Frączek - logopeda Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Aleksandra Frączek - logopeda Katowice | Dobre Miejsce",
    description:
      "Aleksandra Frączek - logopeda Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/aleksandra-fraczek",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/logopeda-sm.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function AleksandraFraczek() {
  return (
    <SpecialistProfile
      name="Aleksandra Frączek"
      role="Logopeda Katowice"
      photo="/logopeda-sm.webp"
      intro="Jestem absolwentką kierunku logopedia na Uniwersytecie Jagielloński w Krakowie, gdzie zdobyłam rzetelne przygotowanie teoretyczne oraz praktyczne w zakresie diagnozy i terapii zaburzeń mowy. Swoje doświadczenie zdobywałam m.in. podczas praktyk w Polskim Centrum Rehabilitacji Funkcjonalnej VOTUM oraz na Oddziale Klinicznym Psychiatrii Dorosłych, Dzieci i Młodzieży Szpitala Uniwersyteckiego w Krakowie."
    >
      <p>
        Od 2019 roku pracuję jako logopeda. W swojej pracy łączę profesjonalizm
        z empatią i uważnością na potrzeby Pacjenta. Tworzę bezpieczną,
        wspierającą przestrzeń, w której terapia przebiega skutecznie
        i w przyjaznej atmosferze.
      </p>
      <p>
        <strong>
          Prowadzę terapie i diagnozy logopedyczne dla dzieci przedszkolnych,
          szkolnych, młodzieży oraz dorosłych w zakresie:
        </strong>
      </p>
      <ul>
        <li>opóźnienia rozwoju mowy u dzieci</li>
        <li>
          zaburzeń miofunkcjonalnych – zaburzenia z poziomu napięcia
          mięśniowego w obrębie strefy orofacjalnej (w tym: pacjenci
          ortodontyczni)
        </li>
        <li>korekcji wad wymowy u dzieci/dorosłych</li>
        <li>jąkania u dzieci/młodzieży</li>
        <li>zespołu Downa</li>
        <li>zaburzeń mowy u dzieci z rozszczepem podniebienia</li>
        <li>
          zaburzeń mowy występujących w przebiegu chorób neurologicznych
          (afazje) u dzieci/dorosłych
        </li>
      </ul>
    </SpecialistProfile>
  );
}
