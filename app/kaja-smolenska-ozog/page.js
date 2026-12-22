import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title: "Kaja Smoleńska-Ożóg - neurologopeda Katowice | Dobre Miejsce",
  description:
    "Kaja Smoleńska-Ożóg - neurologopeda Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Kaja Smoleńska-Ożóg - neurologopeda Katowice | Dobre Miejsce",
    description:
      "Kaja Smoleńska-Ożóg - neurologopeda Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/kaja-smolenska-ozog",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/kaja-smolenska-ozog.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function KajaSmolenskaOzog() {
  return (
    <SpecialistProfile
      name="Kaja Smoleńska-Ożóg"
      role="Neurologopeda Katowice"
      photo="/kaja-smolenska-ozog.webp"
      intro="Jestem logopedą, neurologopedą oraz pedagogiem. Doświadczenie zdobyłam pracując w Poradni Logopedycznej w Górnośląskim Centrum Zdrowia Dziecka, poradniach rehabilitacyjnych oraz licznych placówkach szkolno-przedszkolnych."
    >
      <p>
        W mojej pracy najważniejsze jest dla mnie zdobycie zaufania
        i indywidualne podejście do każdego pacjenta. Wspólnie wyznaczamy cele
        i razem przechodzimy przez kolejne etapy terapii. Patrzę na człowieka
        całościowo – nie skupiam się wyłącznie na mowie, ale biorę pod uwagę
        wszystkie aspekty, które mogą wpływać na jego funkcjonowanie i rozwój.
      </p>
      <p>
        <strong>Zakres działań diagnostycznych i terapeutycznych:</strong>
      </p>
      <ul>
        <li>
          wczesna interwencja logopedyczna, karmienie noworodków i niemowlaków
        </li>
        <li>opóźnienie rozwoju mowy</li>
        <li>nieprawidłowa artykulacja dzieci, młodzieży i dorosłych</li>
        <li>zaburzenia miofunkcjonalne</li>
        <li>pacjenci ortodontyczni</li>
        <li>jąkanie, zaburzenia niepłynności mowy</li>
      </ul>
    </SpecialistProfile>
  );
}
