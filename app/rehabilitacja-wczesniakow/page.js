import Link from "next/link";
import PageTemplate from "../components/page-template";

const DESCRIPTION =
  "Rehabilitacja wcześniaków w Katowicach – terapia dostosowana do wieku skorygowanego dziecka, ćwiczenia i wskazówki pielęgnacyjne dla rodziców. Dobre Miejsce, tel. 577 611 464.";

export const metadata = {
  title: "Rehabilitacja wcześniaków Katowice | Dobre Miejsce",
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Rehabilitacja wcześniaków Katowice | Dobre Miejsce",
    description: DESCRIPTION,
    url: "https://dobremiejsce-fizjoterapia.pl/rehabilitacja-wczesniakow",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/baby-hero.webp",
        width: 1920,
        height: 1272,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function RehabilitacjaWczesniakow() {
  return (
    <PageTemplate
      title={
        <>
          Rehabilitacja wcześniaków
          <br />
          Katowice
        </>
      }
      lead="Kiedy maluszek przychodzi na świat wcześniej niż planowano, rodzice stają przed wieloma wyzwaniami i pytaniami. W Dobrym Miejscu prowadzimy rehabilitację wcześniaków i pomagamy rodzicom w codziennej opiece nad dzieckiem."
      img="/baby-hero.webp"
      alt="Rehabilitacja wcześniaków Katowice"
      bannerTitle="Rehabilitacja wcześniaków Katowice"
      bannerBody="Jeśli Twoje dziecko urodziło się przedwcześnie i masz pytania dotyczące jego rozwoju ruchowego, umów się na konsultację. Ocenimy rozwój maluszka, omówimy plan terapii i pokażemy ćwiczenia do wykonywania w domu."
    >
      <h2>Dlaczego rehabilitacja wcześniaków jest tak istotna?</h2>
      <p>
        Dzieci urodzone przedwcześnie potrzebują szczególnej troski i uwagi.
        Ich układy – nerwowy, mięśniowy i kostny – nie miały wystarczająco dużo
        czasu, by w pełni dojrzeć w brzuchu mamy. To sprawia, że mogą
        potrzebować dodatkowego wsparcia w swoim rozwoju.
      </p>
      <p>
        Fizjoterapeutka{" "}
        <Link href="/kamila-wlodarczyk">Kamila Włodarczyk</Link> na co dzień
        pracuje w Górnośląskim Centrum Zdrowia Dziecka w Katowicach oraz
        Szpitalu Miejskim w Rudzie Śląskiej, gdzie opiekuje się najmniejszymi
        pacjentami.
      </p>

      <h2>Jak wspieramy rozwój wcześniaków?</h2>
      <p>
        Plan terapii przygotowujemy indywidualnie dla każdego maluszka, biorąc
        pod uwagę:
      </p>
      <ul>
        <li>wiek skorygowany dziecka,</li>
        <li>jego aktualny poziom rozwoju,</li>
        <li>szczególne potrzeby wynikające z wcześniactwa,</li>
        <li>komfort emocjonalny zarówno dziecka, jak i rodziców.</li>
      </ul>

      <h2>Na czym polega terapia?</h2>
      <p>
        Terapia jest delikatna i dostosowana do możliwości dziecka. Jej celem
        jest:
      </p>
      <ul>
        <li>wspieranie rozwoju psychoruchowego,</li>
        <li>osiąganie kolejnych kamieni milowych,</li>
        <li>wczesne reagowanie na trudności rozwojowe,</li>
        <li>wzmacnianie naturalnych mechanizmów adaptacyjnych dziecka.</li>
      </ul>

      <h2>Dla rodziców wcześniaków</h2>
      <p>
        Wiemy, że opieka nad wcześniakiem może budzić wiele obaw. Dlatego
        w naszej pracy nie tylko zajmujemy się rehabilitacją maluszka, ale
        także:
      </p>
      <ul>
        <li>uczymy rodziców, jak bezpiecznie pielęgnować dziecko,</li>
        <li>pokazujemy ćwiczenia, które można wykonywać w domu,</li>
        <li>odpowiadamy na pytania i wątpliwości,</li>
        <li>wspieramy emocjonalnie w trudnych momentach.</li>
      </ul>
    </PageTemplate>
  );
}
