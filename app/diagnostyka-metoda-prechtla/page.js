import PageTemplate from "../components/page-template";

export const metadata = {
  title: "Diagnostyka metodą Prechtla Katowice| Dobre Miejsce",
  description:
    "Specjalistyczna diagnostyka rozwoju niemowląt metodą Prechtla w Katowicach. Wczesne wykrywanie zaburzeń rozwojowych u wcześniaków i noworodków.",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Diagnostyka metodą Prechtla Katowice| Dobre Miejsce",
    description:
      "Specjalistyczna diagnostyka rozwoju niemowląt metodą Prechtla w Katowicach. Wczesne wykrywanie zaburzeń rozwojowych u wcześniaków i noworodków.",
    url: "https://dobremiejsce-fizjoterapia.pl/diagnostyka-metoda-prechtla",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/baby-hero.jpg",
        width: 1920,
        height: 1272,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function DiagnostykaMetodaPrechtla() {
  return (
    <PageTemplate
      title={
        <>
          Diagnostyka metodą Prechtla w&nbsp;Katowicach - wczesne wsparcie
          w&nbsp;rozwoju Twojego dziecka
        </>
      }
      lead="Czy wiesz, że już w pierwszych miesiącach życia możemy ocenić, czy rozwój Twojego maluszka przebiega prawidłowo? Diagnostyka metodą Prechtla to delikatne i precyzyjne narzędzie, które pomaga nam w tym zadaniu."
      img="/baby-hero.jpg"
      alt="Diagnostyka metodą Prechtla w Katowicach"
      bannerBody="Nie czekaj - zadbaj o rozwój swojego maluszka już dziś. Umów się na badanie metodą Prechtla w Katowicach i zyskaj pewność, że rozwój Twojego dziecka jest pod najlepszą opieką."
    >
      <h2>Czym jest metoda Prechtla?</h2>
      <p>
        To specjalistyczne badanie, które pozwala nam obserwować naturalne ruchy
        dziecka - bez dotykania go czy wymuszania jakichkolwiek zachowań. Jest
        szczególnie cenne dla:
      </p>
      <ul>
        <li>wcześniaków</li>
        <li>noworodków z grupy ryzyka</li>
        <li>niemowląt do 5 miesiąca życia</li>
        <li>dzieci, których rozwój budzi niepokój rodziców</li>
      </ul>

      <h2>Jak przebiega badanie?</h2>
      <p>
        Podczas diagnostyki skupiamy się na obserwacji tzw. ruchów globalnych
        (GMs - General Movements). Te naturalne ruchy obejmują:
      </p>
      <ul>
        <li>całe ciało dziecka</li>
        <li>kończyny górne i dolne</li>
        <li>szyję i tułów</li>
      </ul>

      <h2>Co nas interesuje podczas obserwacji?</h2>
      <p>
        Przyglądamy się dokładnie, jak dziecko się porusza, zwracając uwagę na:
      </p>
      <ul>
        <li>płynność i harmonię ruchów</li>
        <li>ich intensywność i zakres</li>
        <li>zmienność i dynamikę</li>
        <li>rotacje wokół osi kończyn</li>
        <li>naturalny przebieg sekwencji ruchowych</li>
      </ul>

      <h2>Dlaczego warto wykonać badanie?</h2>
      <p>Diagnostyka metodą Prechtla:</p>
      <ul>
        <li>jest całkowicie bezpieczna i nieinwazyjna</li>
        <li>pozwala wcześnie wykryć ewentualne trudności rozwojowe</li>
        <li>umożliwia szybkie rozpoczęcie odpowiedniej terapii</li>
        <li>daje wskazówki do dalszej pracy z dzieckiem</li>
        <li>pomaga monitorować postępy rozwoju</li>
      </ul>

      <h2>Kiedy wykonujemy badanie?</h2>
      <p>
        Ruchy globalne pojawiają się u dzieci między 9 a 12 tygodniem życia
        i utrzymują się do około 46-49 tygodnia. To właśnie w tym okresie możemy
        najlepiej ocenić ich jakość i znaczenie dla rozwoju dziecka.
      </p>

      <h2>Co po badaniu?</h2>
      <p>Na podstawie przeprowadzonej diagnostyki:</p>
      <ul>
        <li>przedstawiamy szczegółową ocenę rozwoju dziecka</li>
        <li>wyjaśniamy znaczenie zaobserwowanych wzorców ruchowych</li>
        <li>ustalamy plan dalszego postępowania</li>
        <li>w razie potrzeby planujemy odpowiednią terapię</li>
        <li>udzielamy wskazówek do pracy w domu</li>
      </ul>

      <h2>Diagnostyka Prechtla w Katowicach: profesjonalne wsparcie</h2>
      <p>
        W Dobrym Miejscu w Katowicach badanie przeprowadzają certyfikowani
        specjaliści z wieloletnim doświadczeniem w pracy z najmłodszymi
        pacjentami. Rozumiemy, jak ważna jest wczesna diagnostyka, dlatego dbamy
        o spokojną, przyjazną atmosferę podczas badania.
      </p>
    </PageTemplate>
  );
}
