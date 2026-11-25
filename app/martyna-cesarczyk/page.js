import Link from "next/link";
import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title:
    "Martyna Cesarczyk - fizjoterapeuta dzieci w Katowicach | Dobre Miejsce",
  description:
    "Martyna Cesarczyk - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Martyna Cesarczyk - fizjoterapeuta dzieci",
    description:
      "Martyna Cesarczyk - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/martyna-cesarczyk",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/martyna-cesarczyk.png",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function MartynaCesarczyk() {
  return (
    <SpecialistProfile
      name="Martyna Cesarczyk"
      role="Fizjoterapeuta dziecięcy Katowice"
      photo="/martyna-cesarczyk.png"
      email="cesarczykmartyna@gmail.com"
      intro="Jestem absolwentką kierunku fizjoterapii Śląskiego Uniwersytetu Medycznego w Katowicach, studiów podyplomowych na kierunku Neurorozwojowa Terapia Dzieci z Chorobami Układu Nerwowego oraz studiów podyplomowych pedagogicznych."
      qualifications={[
        "NDT Bobath Basic dla dzieci 2021 (EBTA)",
        "Kurs diagnozy i terapii Integracji Sensorycznej I i II stopień 2018/2019",
        "PNF podstawowy 2016 (PNF Basic course)",
        "Elastyczny Terapeutyczny Taping w pediatrii 2022",
        "Kinesiotaping podstawowy 2014",
        "Visual Impairment in infants with brain damage dr Andrea Guzetta 2022",
        "Dziecko słabowidzące albo zagrożone rozwojem słabo wzroczności u fizjoterapeuty – podstawowe informacje i strategie pracy dr Agata Grzegorzewska 2022",
        "Dobór indywidualnych wkładek Igli MEDI 2023",
        "ZOGA Niemowląt moduł I i II 2024",
        "Osteopatia Pediatryczna w Zaburzeniach Układu Pokarmowego 2024",
        "HINE (HAMMERSMITH INFANT NEUROLOGICAL EXAMINATION) 2024",
        "GTS - Stopa Dziecka - diagnostyka i terapia 2025",
        "Motoryczna Terapia Jedzenia 2025",
        "ZOGA Wady Postawy 2025",
      ]}
    >
      <p>
        Swoje doświadczenie w fizjoterapii pediatrycznej zdobywałam m.in.
        w Górnośląskim Centrum Zdrowia Dziecka w Katowicach, Centrum Intensywnej
        Terapii Olinek w Warszawie, NZOZ Terapia w Rudzie Śląskiej i SORO dla
        Dzieci Niepełnosprawnych w Katowicach.
      </p>
      <p>
        W dziedzinie fizjoterapii pediatrycznej najbardziej pasjonuje mnie
        praca z dziećmi z mózgowym porażeniem dziecięcym i innymi chorobami
        centralnego układu nerwowego. Mam doświadczenie w pracy z niemowlętami
        i dziećmi z{" "}
        <Link href="/terapia-wad-postawy-u-dzieci">wadami postawy ciała</Link>.
        Prowadzę również{" "}
        <Link href="/terapia-si-w-katowicach">
          diagnozę i terapię integracji sensorycznej
        </Link>
        .
      </p>
    </SpecialistProfile>
  );
}
