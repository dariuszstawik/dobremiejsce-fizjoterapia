import Link from "next/link";
import PageTemplate from "../components/page-template";

export const metadata = {
  title: "Wkładki ortopedyczne dla dzieci – Katowice | Dobre Miejsce",
  description:
    "Dobór wkładek ortopedycznych dla dzieci w Katowicach – ocena stóp, analiza chodu, badanie na podoskopie. Dobre Miejsce, tel. 577 611 464.",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Wkładki ortopedyczne dla dzieci – Katowice | Dobre Miejsce",
    description:
      "Dobór wkładek ortopedycznych dla dzieci w Katowicach – ocena stóp, analiza chodu, badanie na podoskopie. Dobre Miejsce, tel. 577 611 464.",
    url: "https://dobremiejsce-fizjoterapia.pl/wkladki-ortopedyczne-igli-junior",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/igli-junior-2.webp",
        width: 1024,
        height: 1538,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function WkladkiIgliJunior() {
  return (
    <PageTemplate
      title={
        <>
          Wkładki ortopedyczne dla dzieci
          <br />
          Katowice
        </>
      }
      lead="Zdrowe stopy to podstawa prawidłowego rozwoju postawy Twojego dziecka. Wkładki ortopedyczne dobieramy po ocenie budowy stóp i chodu dziecka."
      img="/igli-junior-2.webp"
      alt="Wkładki ortopedyczne"
      bannerBody="Zapraszamy na konsultację, podczas której ocenimy, czy wkładki ortopedyczne będą odpowiednim rozwiązaniem dla Twojego dziecka."
    >
      <h2>Kiedy warto rozważyć wkładki ortopedyczne?</h2>
      <p>Wkładki mogą być szczególnie pomocne przy:</p>
      <ul>
        <li>stopach płaskich</li>
        <li>stopach płasko-koślawych</li>
        <li>nieprawidłowym ustawieniu pięt</li>
        <li>problemach z równowagą</li>
        <li>dolegliwościach bólowych stóp</li>
        <li>zaburzeniach chodu</li>
      </ul>

      <h2>Proces doboru wkładek</h2>
      <p>
        <Link href="/">W Dobrym Miejscu w Katowicach</Link> przeprowadzamy
        diagnostykę, która obejmuje:
      </p>
      <ul>
        <li>szczegółową ocenę budowy stóp</li>
        <li>analizę chodu dziecka</li>
        <li>badanie na podoskopie</li>
        <li>pomiary potrzebne do dopasowania wkładek</li>
      </ul>

      <h2>Do czego służą wkładki?</h2>
      <p>Zadaniem wkładek jest:</p>
      <ul>
        <li>stabilizacja stopy w bucie</li>
        <li>prowadzenie pięty</li>
        <li>wsparcie kontroli postawy ciała</li>
      </ul>

      <h2>Wkładki to element terapii</h2>
      <p>Wkładki stosujemy razem z:</p>
      <ul>
        <li>regularnymi ćwiczeniami rehabilitacyjnymi</li>
        <li>odpowiednio dobranym obuwiem</li>
        <li>codzienną aktywnością fizyczną</li>
      </ul>

      <h2>Jak wygląda współpraca?</h2>
      <p>Nasz zespół:</p>
      <ul>
        <li>przeprowadzi diagnostykę</li>
        <li>dobierze odpowiedni model wkładek</li>
        <li>nauczy prawidłowego użytkowania</li>
        <li>zaplanuje program ćwiczeń uzupełniających</li>
        <li>będzie monitorował postępy terapii</li>
      </ul>
    </PageTemplate>
  );
}
