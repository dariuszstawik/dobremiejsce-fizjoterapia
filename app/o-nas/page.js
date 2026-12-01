import {
  AboutApproach,
  AboutCare,
  AboutHistory,
  AboutIntro,
  AboutValues,
} from "../components/about/AboutTop";
import {
  AboutCareList,
  AboutContact,
  AboutGalleryTeaser,
  AboutRegistration,
  AboutTeam,
} from "../components/about/AboutBottom";

const DESCRIPTION =
  "Dobre Miejsce w Katowicach założyły fizjoterapeutki dziecięce Kamila Włodarczyk i Martyna Cesarczyk. Dziś to zespół specjalistów: fizjoterapia, neurologopedia, integracja sensoryczna i osteopatia dla dzieci od pierwszych dni życia.";

export const metadata = {
  title: "O nas | Dobre Miejsce",
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "O nas | Dobre Miejsce",
    description: DESCRIPTION,
    url: "https://dobremiejsce-fizjoterapia.pl/o-nas",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/dobremiejsce009.jpg",
        width: 1200,
        height: 800,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

// Strona O nas wg makiety design-ref/o-nas-v2.dc.html
export default function ONas() {
  return (
    <>
      <AboutIntro />
      <AboutHistory />
      <AboutApproach />
      <AboutCare />
      <AboutValues />
      <AboutGalleryTeaser />
      <AboutCareList />
      <AboutTeam />
      <AboutRegistration />
      <AboutContact />
    </>
  );
}
