import Link from "next/link";
import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title:
    "Jakub Śmistek - Fizjoterapeuta, certyfikowany terapeuta integracji sensorycznej Katowice | Dobre Miejsce",
  description:
    "Jakub Śmistek - Fizjoterapeuta, certyfikowany terapeuta integracji sensorycznej Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Jakub Śmistek - Fizjoterapeuta, certyfikowany terapeuta integracji sensorycznej Katowice | Dobre Miejsce",
    description:
      "Jakub Śmistek - Fizjoterapeuta, certyfikowany terapeuta integracji sensorycznej Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/jakub-smistek",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/jakub-smistek.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function JakubSmistek() {
  return (
    <SpecialistProfile
      name="Jakub Śmistek"
      role="Fizjoterapeuta, certyfikowany terapeuta integracji sensorycznej"
      photo="/jakub-smistek.webp"
      intro={
        <>
          Na co dzień pracuję z dziećmi z wadami postawy, wadami stóp, MPD,
          autyzmem, zespołem Aspergera, zespołem Downa oraz zaburzeniami procesów{" "}
          <Link href="/terapia-si-w-katowicach">integracji sensorycznej.</Link>{" "}
          W pracy łączę różne metody fizjoterapeutyczne. Każdy plan terapii
          przygotowuję indywidualnie, tak aby był ciekawy i motywujący.
        </>
      }
      qualificationsTitle="Wykształcenie"
      qualifications={[
        "Absolwent Uniwersytetu Jana Kochanowskiego w Kielcach na Collegium Medicum, kierunek: fizjoterapia",
      ]}
    >
      <p>
        Dla mnie fizjoterapia to nie tylko praca, ale sposób patrzenia na świat
        — pełen empatii, cierpliwości i wiary w potencjał każdego dziecka.
        Wierzę, że nawet najmniejsze postępy są wielkimi zwycięstwami, a każdy
        dzień w gabinecie to szansa, by pomóc komuś poczuć się silniejszym. Poza
        swoją pracą lubię również podróże górskie, bieganie, taniec, a dla
        relaksu lubię zanurzyć się w media w świecie fantasy lub grać w gry
        komputerowe.
      </p>
    </SpecialistProfile>
  );
}
