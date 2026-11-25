import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title:
    "Sebastian Niemczyk - fizjoterapeuta dzieci w Katowicach | Dobre Miejsce",
  description:
    "Sebastian Niemczyk- fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Sebastian Niemczyk- fizjoterapeuta dzieci",
    description:
      "Sebastian Niemczyk - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/sebastian-niemczyk",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/sebastian-niemczyk.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function SebastianNiemczyk() {
  return (
    <SpecialistProfile
      name="Sebastian Niemczyk"
      role="Fizjoterapeuta dziecięcy Katowice"
      photo="/sebastian-niemczyk.webp"
      intro="Ruch uważam za jeden z najważniejszych elementów życia – to zarówno przywilej, jak i fundament zdrowia. Po wielu latach pracy w prywatnych placówkach dla dzieci i młodzieży rozpocząłem pracę w szpitalu, gdzie miałem okazję poznawać różne oddziały: od ortopedii i chirurgii urazowej, przez anestezjologię i intensywną terapię, neurochirurgię, kardiochirurgię, chirurgię dziecięcą, pediatrię, aż po diabetologię. To właśnie tutaj odkryłem, że moja prawdziwa pasja to Oddział Chirurgii Urazowo-Ortopedycznej – miejsce, w którym mogę pomagać pacjentom wracać do pełnej sprawności, czasem dosłownie stawiając ich z powrotem na nogi."
      qualificationsTitle="Wybrane kursy i szkolenia"
      qualifications={[
        "Przygotowanie pedagogiczne 2018",
        "Blizna - terapia kompleksowa 2019",
        "Uszkodzenie więzadła krzyżowego przedniego 2023",
        "Mały sportowiec 2023",
        "Fizjoterapia w oddziałach intensywnej terapii i intensywnego nadzoru–od tlenoterapii biernej do nieinwazyjnej wentylacji 2023",
        "Staw kolanowy - badanie i strategie leczenia 2023",
        "Leczenie operacyjne w ortopedii 2023",
        "Choroba Osgood-Schlattera 2024",
        "Ból stawu kolanowego 2025",
        "Pourazowa niestabilność stawu skokowego 2025",
        "Medycyna sportowa w pracy fizjoterapeuty i trenera 2025",
      ]}
    >
      <p>
        W pracy z pacjentami – zarówno dziećmi, jak i młodzieżą – najważniejsze
        są dla mnie relacje. Budowanie przyjaznej atmosfery pozwala, aby
        terapia, nawet jeśli wiąże się z bólem, dyskomfortem lub wysiłkiem,
        była bezpieczna, mniej stresująca i efektywna. Staram się pokazać
        pacjentom, że ruch może nie tylko pomagać w powrocie do zdrowia, ale też
        sprawiać radość i być częścią aktywnego, pełnego energii życia.
      </p>
      <p>
        Studiowałem Fizjoterapię na Akademii Wychowania Fizycznego w Katowicach,
        a od 2017 roku rozwijam się zawodowo, korzystając z różnorodnych szkoleń
        oraz doświadczeń zdobytych w pracy z pacjentami na wielu oddziałach
        szpitalnych. Na co dzień staram się też być na bieżąco – szukam
        nowości, czytam i poszerzam wiedzę z zakresu fizjoterapii, bo wierzę, że
        tylko dzięki ciągłemu rozwojowi mogę jak najlepiej wspierać swoich
        pacjentów.
      </p>
    </SpecialistProfile>
  );
}
