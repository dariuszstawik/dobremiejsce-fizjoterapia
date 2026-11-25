import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title:
    "Katarzyna Gawęda - fizjoterapeuta dzieci w Katowicach | Dobre Miejsce",
  description:
    "Katarzyna Gawęda - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Katarzyna Gawęda - fizjoterapeuta dzieci",
    description:
      "Katarzyna Gawęda - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/katarzyna-gaweda",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/katarzyna-gaweda-sm.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function KatarzynaGaweda() {
  return (
    <SpecialistProfile
      name="Katarzyna Gawęda"
      role="Fizjoterapeuta dziecięcy Katowice"
      photo="/katarzyna-gaweda-sm.webp"
      intro="Jestem absolwentką kierunku fizjoterapii Śląskiego Uniwersytetu Medycznego w Katowicach, oraz studiów podyplomowych na kierunku pedagigika."
      qualifications={[
        "NDT Bobath Basic dla dzieci 2021/2022 (EBTA)",
        "Kurs diagnozy i terapii Integracji Sensorycznej I i II stopień 2019/2020",
        "Kurs Bilateralnej Integracji 2018",
        "Kurs Trójpłaszczyznowa Manualna terapia wad stóp u dzieci 2021",
        "Kurs Hipotonia u niemowląt 2021",
        "Kurs Terapia oddechowa 2018",
        "Kurs Analiza rozwoju ruchowego dziecka w pierwszym roku życia 2017",
        "Kurs Diagnostyka i podstawowe zasady leczenia zachowawczego skolioz idiopatycznych 2019",
        "Kurs Babywork - Rozluźnianie mięśniowo - powięziowe w pediatrii 2022",
        "Elastyczny Terapeutyczny Taping w pediatrii 2021",
      ]}
    >
      <p>
        Swoje doświadczenie w fizjoterapii pediatrycznej zdobywam już od 10 lat.
        Staram się stale poszerzać swoją wiedzę z zakresu fizjoterapii
        uczestnicząc aktywnie w kursach, warsztatach oraz konferencjach. Miałam
        okazję prowadzić badania przesiewowe dzieci żłobkowych, przedszkolnych
        i szkolnych w wielu placówkach pedagogicznych.
      </p>
      <p>
        Specjalizuję się w pracy z niemowlętami. Z uwagi na to, że sama jestem
        mamą wiem jak ważne jest poczucie bezpieczeństwa dziecka i rodzica
        podczas terapii.
      </p>
      <p>
        Staram się dostosowywać swoją wiedzę z różnych dziedzin, aby móc jak
        najlepiej otoczyć indywidualną opieką każdego pacjenta. Mam
        doświadczenie w pracy z dziećmi z wadami postawy ciała, dziećmi
        autystycznymi, i z zaburzeniami integracji sensorycznej.
      </p>
    </SpecialistProfile>
  );
}
