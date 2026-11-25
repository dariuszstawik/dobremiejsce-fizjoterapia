import Link from "next/link";
import PageTemplate from "../components/page-template";

export const metadata = {
  title: "Terapia wad postawy u dzieci Katowice | Dobre Miejsce",
  description:
    "Profesjonalna terapia wad postawy u dzieci w Katowicach – ćwiczenia korekcyjne, wkładki ortopedyczne",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Terapia wad postawy u dzieci Katowice",
    description:
      "Profesjonalna terapia wad postawy u dzieci w Katowicach – ćwiczenia korekcyjne, wkładki ortopedyczne",
    url: "https://dobremiejsce-fizjoterapia.pl/terapia-wad-postawy-u-dzieci",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/dm7.webp",
        width: 2000,
        height: 2667,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function TerapiaWadPostawyUDzieci() {
  return (
    <PageTemplate
      title={
        <>
          Terapia wad postawy <br /> Katowice
        </>
      }
      lead="Czy zauważyłeś/aś, że Twoje dziecko często się garbi, ma asymetryczne ramiona lub skarży się na bóle pleców? Te sygnały mogą wskazywać na wady postawy, które - wcześnie wykryte i leczone - można skutecznie skorygować."
      img="/dm7.webp"
      alt="Terapia wad postawy w Katowicach"
      bannerTitle="Rehabilitacja wad postawy Katowice"
      bannerBody="Nie czekaj, aż wady postawy się pogłębią. Umów się na wizytę diagnostyczną, podczas której ocenimy postawę Twojego dziecka i zaproponujemy odpowiedni plan terapii. W Dobrym Miejscu łączymy profesjonalizm z przyjazną atmosferą, dzięki czemu dzieci chętnie uczestniczą w zajęciach."
      imgBottom
    >
      <h2>Dlaczego wady postawy są tak istotnym problemem?</h2>
      <p>
        W dzisiejszych czasach dzieci spędzają coraz więcej czasu w pozycji
        siedzącej - przed komputerem, tabletem czy telefonem. To, w połączeniu
        z mniejszą aktywnością fizyczną, może prowadzić do:
      </p>
      <ul>
        <li>nieprawidłowego rozwoju kręgosłupa</li>
        <li>asymetrii w układzie mięśniowym</li>
        <li>problemów ze stopami</li>
        <li>dolegliwości bólowych</li>
        <li>zmniejszonej wydolności fizycznej</li>
      </ul>

      <h2>Kompleksowa diagnostyka wad postawy</h2>
      <p>
        <Link href="/">W Dobrym Miejscu w Katowicach</Link> przeprowadzamy
        szczegółową ocenę postawy ciała dziecka, która obejmuje:
      </p>
      <ul>
        <li>badanie postawy w statyce i podczas ruchu</li>
        <li>analizę rozkładu ciężaru ciała</li>
        <li>ocenę stóp przy użyciu specjalistycznego podoskopu</li>
        <li>badanie zakresu ruchomości stawów</li>
        <li>specjalistyczne testy funkcjonalne</li>
      </ul>

      <h2>Rehabilitacja wad postawy Katowice - jak pomagamy?</h2>
      <p>
        Nasz program terapeutyczny jest zawsze dostosowany do indywidualnych
        potrzeb dziecka i może obejmować:
      </p>
      <ul>
        <li>ćwiczenia korekcyjne dopasowane do wieku i możliwości</li>
        <li>terapię mięśniowo-powięziową</li>
        <li>naukę prawidłowych nawyków ruchowych</li>
        <li>stretching i ćwiczenia rozciągające</li>
        <li>elementy zabawowe, które motywują do ćwiczeń</li>
      </ul>

      <h2>Diagnoza i korekcja stóp</h2>
      <p>W przypadku wad stóp oferujemy:</p>
      <ul>
        <li>szczegółową diagnostykę z użyciem podoskopu</li>
        <li>
          dobór indywidualnie dopasowanych{" "}
          <Link href="/wkladki-ortopedyczne-igli-junior">
            wkładk ortopedycznych IGLI Junior
          </Link>
          ,
        </li>
        <li>program ćwiczeń wzmacniających mięśnie stóp</li>
        <li>porady dotyczące odpowiedniego obuwia</li>
      </ul>

      <h2>Wsparcie dla rodziców</h2>
      <p>Wiemy, jak ważna jest kontynuacja terapii w domu, dlatego:</p>
      <ul>
        <li>uczymy rodziców prostych ćwiczeń do wykonywania z dzieckiem</li>
        <li>doradzamy w organizacji ergonomicznego miejsca do nauki</li>
        <li>proponujemy aktywności sportowe odpowiednie dla dziecka</li>
        <li>pomagamy wprowadzić zdrowe nawyki ruchowe w codzienne życie</li>
      </ul>

      <h2>Profilaktyka przede wszystkim</h2>
      <p>
        Zachęcamy do regularnych wizyt kontrolnych, nawet jeśli nie zauważasz
        niepokojących objawów. Wczesne wykrycie problemów z postawą pozwala na
        szybką interwencję i lepsze efekty terapii.
      </p>
    </PageTemplate>
  );
}
