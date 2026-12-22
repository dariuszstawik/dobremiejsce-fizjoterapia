import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title: "Julianna Gwóźdź - fizjoterapeuta dzieci w Katowicach | Dobre Miejsce",
  description:
    "Julianna Gwóźdź - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Julianna Gwóźdź - fizjoterapeuta dzieci",
    description:
      "Julianna Gwóźdź - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/julianna-gwozdz",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/julianna-gwozdz.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function JuliannaGwozdz() {
  return (
    <SpecialistProfile
      name="Julianna Gwóźdź"
      role="Fizjoterapeuta dziecięcy Katowice"
      photo="/julianna-gwozdz.webp"
      intro="Jestem magistrem fizjoterapii, absolwentką Śląskiego Uniwersytetu Medycznego w Katowicach oraz studiów podyplomowych przygotowania pedagogicznego. Posiadam 10-letnie doświadczenie w pracy z dziećmi. Od początku swojej pracy zawodowej pracowałam z najmłodszymi pacjentami."
    >
      <p>
        Jestem terapeutką koncepcji NDT Bobath, której założenia wykorzystuję
        w codziennej pracy. Do każdego pacjenta podchodzę w indywidualny sposób,
        każdą terapię planuję w oparciu o najnowsze standardy wiedzy medycznej,
        stawiając bezpieczeństwo pacjenta na pierwszym miejscu. Terapię
        uzupełniam elementami metody PNF, Trójpłaszczyznowej Terapii Manualnej
        Stóp oraz tapingu rehabilitacyjnego.
      </p>
      <p>
        Zajmuję się terapią wcześniaków i niemowląt z grupy ryzyka
        z opóźnieniem rozwoju psychoruchowego, z zaburzeniami napięcia
        mięśniowego, asymetrią ułożeniową, kręczem szyi, zaburzeniami kształtu
        głowy, a także terapią niemowląt i dzieci z wadami wrodzonymi, chorobami
        metabolicznymi i zespołami genetycznymi.
      </p>
      <p>
        Z roku na rok staram się poszerzać swoją wiedzę z zakresu fizjoterapii
        poprzez uczestnictwo w kursach, szkoleniach, warsztatach oraz
        konferencjach naukowych, by później móc ją wykorzystywać w trakcie
        terapii.
      </p>
    </SpecialistProfile>
  );
}
