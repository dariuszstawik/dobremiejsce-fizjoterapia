import Link from "next/link";
import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title:
    "Michał Handzlik - Dyplomowany osteopata, fizjoterapeuta Katowice | Dobre Miejsce",
  description:
    "Michał Handzlik - Dyplomowany osteopata, fizjoterapeuta Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Michał Handzlik - Dyplomowany osteopata, fizjoterapeuta Katowice | Dobre Miejsce",
    description:
      "Michał Handzlik - Dyplomowany osteopata, fizjoterapeuta Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/michal-handzlik",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/michal-handzlik.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function MichalHandzlik() {
  return (
    <SpecialistProfile
      name="Michał Handzlik D.O."
      role="Dyplomowany osteopata, fizjoterapeuta"
      photo="/michal-handzlik.webp"
      intro={
        <>
          W swojej pracy stawiam na uważność, bezpieczeństwo i indywidualne
          podejście do każdego pacjenta. Jako dyplomowany{" "}
          <Link href="/osteopata-dzieciecy">osteopata</Link> i fizjoterapeuta
          pracuję z dorosłymi, dziećmi i niemowlętami. Celem terapii jest
          zmniejszenie dolegliwości bólowych i poprawa funkcjonowania ciała
          w codziennym życiu.
        </>
      }
      qualifications={[
        "Szkoła Osteopatii Pediatrycznej (dr George Stylian D.O., GradCertOsteoPaed) 2025/nadal",
        "Staw skroniowo-żuchwowy diagnostyka i terapia 2025",
        "Podstawowe wzorce Ontogenezy Motorycznej 2025",
        "Znaczenie badania odruchów oraz próby trakcji w różnych jednostkach chorobowych 2025",
        "Osteopatia Pediatryczna moduł I i II (Marie Caroline Wilieme D.O.) 2024",
        "Ocena postawy ciała u dzieci i młodzieży w kierunku wykrywania nieprawidłowości w jej obrębie 2024",
        "Staw kolanowy - badanie i strategia leczenia 2023",
        "Choroba zwyrodnieniowa stawu kolanowego 2023",
        "Suche igłowanie - medyczna akupunktura – moduł I 2020",
        "Terapia manualna wg Standardów IFOMPT 10 modułów zakończonych egzaminem MT I 2016/2019",
        "PNF Basic 2017",
        "Mobilizacja tkanek miękkich 2014/2015",
        "Aktywne i pasywne techniki rozluźniania mięśniowo-powięziowego 2014/2015",
        "Masaż głęboki tkanek miękkich 2014/2015",
        "Terapia punktów spustowych 2014/2015",
        "Integracja strukturalna w oparciu o łańcuchy mięśniowo-powięziowe – kurs podstawowy 2014/2015",
        "Kinesiotaping - kurs podstawowy 2013",
      ]}
    >
      <p>
        Ukończyłem fizjoterapię na Śląskim Uniwersytecie Medycznym w Katowicach
        oraz 4-letnie studia osteopatyczne w Still Academy of Osteopathy
        w Warszawie. Stale rozwijam swoje kompetencje uczestnicząc w kursach
        i szkoleniach.
      </p>
      <p>
        W terapii kieruję się holistycznym spojrzeniem na organizm, szukając
        przyczyn dolegliwości, a nie tylko ich objawów.
      </p>
    </SpecialistProfile>
  );
}
