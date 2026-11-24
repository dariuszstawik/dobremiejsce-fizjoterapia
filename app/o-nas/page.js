import ListSection from "../components/list-section";
import ParagraphWithImage from "../components/paragraph-with-image";
import ParagraphWithImageOnTheRight from "../components/paragraph-with-image-on-the-right";
import Button from "../components/Button";
import {
  AboutApproach,
  AboutCare,
  AboutHistory,
  AboutIntro,
  AboutValues,
} from "../components/about/AboutTop";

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

      {/* TYMCZASOWO: stare sekcje (lista, zespół, zaproszenie) – zastąpi je punkt 17 planu */}
      <section className="container relative mx-auto px-8 py-16 sm:max-w-xl md:max-w-full md:px-24 lg:max-w-screen-xl lg:px-8">
        <ListSection />

        <div className="max-w-6xl mx-auto">
          <ParagraphWithImage
            title="Nasz zespół"
            subtitle="Dobre Miejsce"
            img="/dobremiejsce005.jpg"
            alt="Dobre Miejsce w Katowicach zaprasza!"
            isLeft
          >
            <>
              <h3 className="mb-3 mt-6 text-2xl font-bold text-gray">
                Kamila Włodarczyk
              </h3>
              Certyfikowana terapeutka NDT-Bobath, specjalizująca się w
              rehabilitacji wcześniaków i noworodków. Jej doświadczenie w
              pracy na oddziale intensywnej terapii noworodka przekłada się na
              wyjątkowe zrozumienie potrzeb najmłodszych pacjentów i ich
              rodzin.
              <div className="mr-auto mt-6 mb-10">
                <Button title="więcej" href="/kamila-wlodarczyk" />
              </div>
              <h3 className="mb-3 mt-6  text-2xl font-bold text-gray">
                Martyna Cesarczyk
              </h3>
              Fizjoterapeutka pediatryczna z bogatym doświadczeniem w terapii
              neurorozwojowej. Specjalizuje się w pracy z dziećmi z mózgowym
              porażeniem dziecięcym i innymi schorzeniami neurologicznymi oraz
              w korekcji wad postawy.
              <div className="mr-auto mt-6 mb-10">
                <Button title="więcej" href="/martyna-cesarczyk" />
              </div>
            </>
          </ParagraphWithImage>

          <ParagraphWithImageOnTheRight
            title="Dobre Miejsce w Katowicach zaprasza!"
            img="/dobremiejsce009.jpg"
            alt="Dobre Miejsce w Katowicach zaprasza!"
            buttonLink="https://dobremiejscefizjoterapiadzieci.booksy.com/"
            buttonTitle="Umów wizytę"
          >
            Jeśli szukasz profesjonalnej opieki fizjoterapeutycznej dla
            swojego dziecka, prowadzonej z pasją i zaangażowaniem, jesteś we
            właściwym miejscu. W Dobrym Miejscu każde dziecko otrzymuje szansę
            na harmonijny rozwój, a rodzice znajdują zrozumienie i wsparcie.
          </ParagraphWithImageOnTheRight>
        </div>
      </section>
    </>
  );
}
