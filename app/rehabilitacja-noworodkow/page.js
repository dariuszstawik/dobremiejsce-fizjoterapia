import Link from "next/link";
import PageTemplate from "../components/page-template";

const DESCRIPTION =
  "Fizjoterapia noworodków i niemowląt z zaburzeniami napięcia mięśniowego w Katowicach – ocena rozwoju ruchowego, terapia metodą NDT-Bobath, ćwiczenia do domu. Dobre Miejsce, tel. 577 611 464.";

export const metadata = {
  title:
    "Rehabilitacja noworodków i niemowląt z zaburzeniami napięcia mięśniowego | Dobre Miejsce",
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title:
      "Rehabilitacja noworodków i niemowląt z zaburzeniami napięcia mięśniowego",
    description: DESCRIPTION,
    url: "https://dobremiejsce-fizjoterapia.pl/rehabilitacja-noworodkow",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/dm8.webp",
        width: 1080,
        height: 810,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function RehabilitacjaNoworodkow() {
  return (
    <PageTemplate
      title="Rehabilitacja noworodków i niemowląt z zaburzeniami napięcia mięśniowego"
      lead="Czy zauważyłeś/aś, że Twoje dziecko preferuje jedną stronę ciała, ma trudności z utrzymaniem główki lub jego ruchy wydają się zbyt wiotkie lub sztywne? Zaburzenia napięcia mięśniowego u najmłodszych warto skonsultować z fizjoterapeutą dziecięcym możliwie wcześnie."
      img="/dm8.webp"
      alt="Rehabilitacja noworodków i niemowląt w Katowicach"
      bannerBody="Jeśli coś niepokoi Cię w ruchach lub ułożeniu ciała Twojego dziecka, umów się na konsultację. Ocenimy rozwój ruchowy maluszka i omówimy z Tobą plan terapii oraz ćwiczenia do wykonywania w domu."
    >
      <h2>Dlaczego napięcie mięśniowe jest tak ważne?</h2>
      <p>
        Prawidłowe napięcie mięśniowe to fundament harmonijnego rozwoju
        dziecka. Wpływa ono na:
      </p>
      <ul>
        <li>umiejętność utrzymania prawidłowej pozycji ciała,</li>
        <li>rozwój motoryki dużej i małej,</li>
        <li>zdolność wykonywania codziennych czynności,</li>
        <li>osiąganie kolejnych kamieni milowych rozwoju,</li>
        <li>ogólny komfort i samopoczucie dziecka.</li>
      </ul>

      <h2>Kiedy warto zgłosić się na konsultację?</h2>
      <p>Obserwuj swojego maluszka – niepokojące mogą być:</p>
      <ul>
        <li>asymetria w ułożeniu ciała lub ruchach,</li>
        <li>trudności z utrzymaniem główki,</li>
        <li>zbyt mocne lub zbyt słabe napięcie mięśni,</li>
        <li>opóźnienie w osiąganiu kamieni milowych,</li>
        <li>preferowanie jednej strony ciała,</li>
        <li>nietypowe wzorce ruchowe.</li>
      </ul>

      <h2>Diagnostyka</h2>
      <p>Pierwsza wizyta to szczegółowa ocena, która obejmuje:</p>
      <ul>
        <li>wywiad dotyczący przebiegu ciąży i porodu,</li>
        <li>badanie napięcia mięśniowego,</li>
        <li>ocenę wzorców ruchowych,</li>
        <li>analizę pozycji spontanicznych,</li>
        <li>obserwację reakcji na różne bodźce.</li>
      </ul>

      <h2>Z jakimi trudnościami pracujemy?</h2>
      <p>
        Prowadzimy terapię dzieci z zaburzeniami napięcia mięśniowego o różnym
        podłożu:
      </p>
      <ul>
        <li>nieprawidłowości neurologiczne,</li>
        <li>mózgowe porażenie dziecięce,</li>
        <li>choroby genetyczne i metaboliczne,</li>
        <li>zaburzenia wynikające z przebiegu ciąży lub porodu,</li>
        <li>asymetrie ułożeniowe.</li>
      </ul>

      <h2>Jak wygląda terapia?</h2>
      <p>Terapię dostosowujemy do potrzeb i wieku dziecka:</p>
      <ul>
        <li>wykorzystujemy metodę NDT-Bobath,</li>
        <li>pracujemy poprzez zabawę i naturalne aktywności,</li>
        <li>uczymy prawidłowych wzorców ruchowych,</li>
        <li>wspieramy symetryczny rozwój,</li>
        <li>wzmacniamy naturalne mechanizmy kompensacyjne.</li>
      </ul>

      <h2>Wsparcie dla rodziców</h2>
      <p>Rodzice są ważną częścią terapii, dlatego:</p>
      <ul>
        <li>pokazujemy ćwiczenia do wykonywania w domu,</li>
        <li>doradzamy w kwestiach pielęgnacji,</li>
        <li>odpowiadamy na pytania i wątpliwości.</li>
      </ul>

      <h2>Dlaczego warto rozpocząć terapię wcześnie?</h2>
      <p>Wczesne rozpoczęcie terapii ma znaczenie, ponieważ:</p>
      <ul>
        <li>układ nerwowy małego dziecka jest najbardziej plastyczny,</li>
        <li>łatwiej jest zapobiegać niż korygować utrwalone wzorce,</li>
        <li>można wykorzystać naturalne okna rozwojowe,</li>
        <li>można wcześniej zareagować na pojawiające się trudności.</li>
      </ul>

      <h2>Kto prowadzi terapię?</h2>
      <p>
        Terapię prowadzą fizjoterapeutki, które na co dzień pracują
        z najmłodszymi pacjentami w szpitalach, w tym na oddziałach intensywnej
        terapii noworodka. <Link href="/zespol">Poznaj nasz zespół</Link>.
      </p>
    </PageTemplate>
  );
}
