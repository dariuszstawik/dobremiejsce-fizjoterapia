import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title:
    "Kamila Włodarczyk - fizjoterapeuta dzieci w Katowicach | Dobre Miejsce",
  description:
    "Kamila Włodarczyk - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Kamila Włodarczyk - fizjoterapeuta dzieci",
    description:
      "Kamila Włodarczyk - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/kamila-wlodarczyk",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/kamila-wlodarczyk.png",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function KamilaWlodarczyk() {
  return (
    <SpecialistProfile
      name="Kamila Włodarczyk"
      role="Fizjoterapeuta dziecięcy Katowice"
      photo="/kamila-wlodarczyk.png"
      email="kamilawlodarczyk.med@gmail.com"
      intro="Jestem absolwentką Śląskiego Uniwersytetu Medycznego. Od 2016 roku zajmuję się fizjoterapią pediatryczną. Terapię neurorozwojową niemowląt prowadzę wg metody NDT-Bobath. Pracuję również ze starszymi dziećmi z wadami postawy ciała, natomiast w pracy zajmuję się głównie diagnozą rozwojową oraz terapią noworodków i dzieci do pierwszego roku życia."
      qualifications={[
        "PNF kurs podstawowy (PNF Basic course) 2017",
        "NDT-Bobath dla dzieci (EBTA) 2018",
        "Terapia oddechowa noworodków, niemowląt i małych dzieci metodą Zwiększania Przepływów Oddechowych AFE/AFI 2019",
        "Opieka, stymulacja i terapia rozwojowa w oddziałach neonatologicznych 2019",
        "NBAS Skala Oceny Zachowania Noworodka (Skala Brazeltona) 2020",
        "Diagnostyka metodą Prechtla - kurs podstawowy 2020",
        "Podejście osteopatyczne w pediatrii (niemowlaki 0-1) 2021",
        "Karmienie wcześniaka na Oddziale Neonatologicznym 2022",
        "ZOGA Niemowląt moduł I i II 2024",
        "Osteopatia Pediatryczna w Zaburzeniach Układu Pokarmowego 2024",
        "HINE (Hammersmith Infant Neurological Examination) 2024",
        "GTS - Stopa Dziecka - diagnostyka i terapia 2025",
        "Współczesna fizjoterapia oddechowa - stymulacja oraz oczyszczanie układu oddechowego od pierwszych dni życia 2025",
      ]}
    >
      <p>
        Na co dzień pracuję w Górnośląskim Centrum Zdrowia Dziecka w Katowicach
        w Oddziale Neonatologii i Intensywnej Terapii Noworodka oraz jako
        konsultant w Oddziale Neonatologii Szpitala Miejskiego w Rudzie
        Śląskiej.
      </p>
      <p>
        Pasja zawodowa zaprowadziła mnie do wyjątkowego porozumienia
        z najmniejszymi pacjentami – jedną z moich misji jest pomoc noworodkom
        i ich rodzinom w adaptacji do nowego świata – również tego po wyjściu
        z Oddziału Intensywnej Terapii. Podczas pracy terapeutycznej szczególnie
        ważna jest dla mnie indywidualność każdego dziecka i to na jej bazie
        buduję diagnozę i terapię.
      </p>
    </SpecialistProfile>
  );
}
