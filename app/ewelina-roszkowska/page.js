import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title:
    "Ewelina Roszkowska - fizjoterapeuta dzieci w Katowicach | Dobre Miejsce",
  description:
    "Ewelina Roszkowska - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Ewelina Roszkowska - fizjoterapeuta dzieci",
    description:
      "Ewelina Roszkowska - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/ewelina-roszkowska",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/ewelina-roszkowska.webp",
        width: 328,
        height: 328,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function EwelinaRoszkowska() {
  return (
    <SpecialistProfile
      name="Ewelina Roszkowska"
      role="Fizjoterapeuta dziecięcy Katowice"
      photo="/ewelina-roszkowska.webp"
      intro="Jestem absolwentką Śląskiego Uniwersytetu Medycznego w Katowicach, a moją zawodową pasją jest wspieranie prawidłowego rozwoju ruchowego najmłodszych. W codziennej pracy skupiam się przede wszystkim na diagnostyce i terapii wad postawy- pomagam dzieciom i młodzieży ze skoliozami, a także z wadami stóp i kolan."
    >
      <p>
        Zajmuję się również dziećmi zmagającymi się z problemami o podłożu
        neurologicznym. Doświadczenie kliniczne zdobywałam m.in. podczas
        praktyk w Górnośląskim Centrum Zdrowia Dziecka w Katowicach, Szpitalu
        Dziecięcym w Sosnowcu oraz w codziennej pracy z pacjentami w placówce
        rehabilitacyjnej Walor.
      </p>
      <p>
        W terapii łączę wiedzę medyczną z empatycznym, pełnym cierpliwości
        podejściem. Zależy mi na tym, aby ćwiczenia były dla dziecka bezpieczne
        i angażujące, a rodzice otrzymywali jasne wskazówki, jak wspierać
        postępy swojej pociechy w domu.
      </p>
    </SpecialistProfile>
  );
}
