import Link from "next/link";
import PageTemplate from "../components/page-template";

export const metadata = {
  title: "Wkładki ortopedyczne IGLI Junior Katowice | Dobre Miejsce",
  description:
    "Wkładki ortopedyczne IGLI Junior to innowacyjne rozwiązanie, które wspiera naturalne kształtowanie się stóp i pomaga korygować ich wady.",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Wkładki ortopedyczne IGLI Junior Katowice | Dobre Miejsce",
    description:
      "Wkładki ortopedyczne IGLI Junior to innowacyjne rozwiązanie, które wspiera naturalne kształtowanie się stóp i pomaga korygować ich wady.",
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
          Wkładki ortopedyczne IGLI Junior
          <br />
          Katowice
        </>
      }
      lead="Zdrowe stopy to podstawa prawidłowego rozwoju postawy Twojego dziecka. Wkładki ortopedyczne IGLI Junior to innowacyjne rozwiązanie, które wspiera naturalne kształtowanie się stóp i pomaga korygować ich wady."
      img="/igli-junior-2.webp"
      alt="Wkładki ortopedyczne IGLI Junior"
      bannerBody="Zapraszamy na konsultację, podczas której ocenimy, czy wkładki IGLI Junior będą odpowiednim rozwiązaniem dla Twojego dziecka."
    >
      <h2>Co wyróżnia wkładki IGLI Junior?</h2>
      <p>
        Wykonane z wysokiej jakości włókna węglowego wkładki IGLI Junior to
        zaawansowane technologicznie rozwiązanie, które:
      </p>
      <ul>
        <li>jest niezwykle lekkie i wytrzymałe</li>
        <li>dostosowuje się do indywidualnych potrzeb dziecka</li>
        <li>zapewnia optymalny komfort podczas chodzenia i zabawy</li>
        <li>wspiera naturalne wzorce ruchowe</li>
      </ul>

      <h2>Kiedy warto rozważyć wkładki IGLI Junior?</h2>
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
        dokładną diagnostykę, która obejmuje:
      </p>
      <ul>
        <li>szczegółową ocenę budowy stóp</li>
        <li>analizę chodu dziecka</li>
        <li>badanie na podoskopie</li>
        <li>pomiary niezbędne do idealnego dopasowania wkładek</li>
      </ul>

      <h2>Korzyści stosowania wkładek IGLI Junior</h2>
      <p>Prawidłowo dobrane wkładki zapewniają:</p>
      <ul>
        <li>stabilne ustawienie stopy w bucie</li>
        <li>optymalne prowadzenie pięty</li>
        <li>lepszą kontrolę postawy ciała</li>
        <li>większy komfort podczas chodzenia</li>
        <li>wsparcie prawidłowego rozwoju stóp</li>
      </ul>

      <h2>Skuteczna terapia to proces</h2>
      <p>
        Pamiętaj, że same wkładki to nie wszystko. Najlepsze efekty osiągniemy
        łącząc:
      </p>
      <ul>
        <li>noszenie wkładek IGLI Junior</li>
        <li>regularne ćwiczenia rehabilitacyjne</li>
        <li>odpowiednio dobrane obuwie</li>
        <li>codzienną aktywność fizyczną</li>
      </ul>

      <h2>Profesjonalne wsparcie</h2>
      <p>Nasz zespół:</p>
      <ul>
        <li>Przeprowadzi dokładną diagnostykę</li>
        <li>Dobierze odpowiedni model wkładek</li>
        <li>Nauczy prawidłowego użytkowania</li>
        <li>Zaplanuje program ćwiczeń uzupełniających</li>
        <li>Będzie monitorował postępy terapii</li>
      </ul>

      <h2>Wybierz najlepsze dla swojego dziecka</h2>
      <p>
        Wkładki IGLI Junior to inwestycja w zdrowy rozwój Twojego dziecka.
        Dzięki połączeniu najnowszej technologii z indywidualnym podejściem do
        każdego małego pacjenta, możemy skutecznie wspierać prawidłowy rozwój
        stóp i postawy ciała.
      </p>
    </PageTemplate>
  );
}
