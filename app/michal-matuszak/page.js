import Link from "next/link";
import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title:
    "Michał Matuszak - Osteopata i fizjoterapeuta dziecięcy Katowice | Dobre Miejsce",
  description:
    "Michał Matuszak- Osteopata i fizjoterapeuta dziecięcy Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Michał Matuszak - Osteopata i fizjoterapeuta dziecięcy Katowice | Dobre Miejsce",
    description:
      "Michał Matuszak- Osteopata i fizjoterapeuta dziecięcy Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/michal-matuszak",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/michal-matuszak.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function MichalMatuszak() {
  return (
    <SpecialistProfile
      name="Michał Matuszak D.O."
      role="Osteopata i fizjoterapeuta dziecięcy Katowice"
      photo="/michal-matuszak.webp"
      intro="Absolwent Flanders International College of Osteophaty, specjalista z wieloletnim doświadczeniem."
    >
      <p>
        Pracuję w oparciu o trzy filary{" "}
        <Link href="/osteopata-dzieciecy">osteopatii</Link>: struktura wpływa
        na funkcję – funkcja wpływa na strukturę – ciało dąży do homeostazy.
      </p>
      <p>
        Diagnozuję i leczę manualnie zaburzenia ruchomości w układzie
        kostno-stawowym, mięśniowo-powięziowym, wisceralnym (narządy
        wewnętrzne) oraz czaszkowo-krzyżowym.
      </p>
      <p>
        Pracuję z niemowlakami, dziećmi, nastolatkami oraz dorosłymi.
        Najczęściej zgłaszane problemy to:
      </p>
      <p>
        <strong>U dzieci:</strong>
      </p>
      <ul>
        <li>zaburzenia ssania, karmienia piersią/butelką</li>
        <li>refluks żołądkowo-przełykowy i ulewania</li>
        <li>kolki, wzdęcia, zaparcia</li>
        <li>asymetria posturalna, tortikolis, plagiocefalia</li>
        <li>opóźnienia w osiąganiu kamieni milowych rozwoju ruchowego</li>
        <li>wzmożone / obniżone napięcie mięśniowe</li>
        <li>
          dolegliwości bólowe kręgosłupa i kończyn u dzieci w wieku szkolnym
        </li>
        <li>stany po urazach okołoporodowych i operacjach</li>
      </ul>
      <p>
        <strong>U dorosłych:</strong>
      </p>
      <ul>
        <li>zespoły bólowe kręgosłupa (rwa kulszowa, dyskopatia, blokady)</li>
        <li>bóle i zawroty głowy o podłożu napięciowym / szyjnym</li>
        <li>zaburzenia stawów skroniowo-żuchwowych (TMJ)</li>
        <li>problemy z zatokami, szumy uszne, uczucie zatkanych uszu</li>
        <li>dolegliwości trawienne i napięcia brzucha</li>
        <li>ograniczenia ruchomości po urazach i zabiegach operacyjnych</li>
      </ul>
      <p>
        Zapraszam na kompleksową diagnostykę osteopatyczną i terapię
        indywidualnie dopasowaną do Twoich potrzeb.
      </p>
    </SpecialistProfile>
  );
}
