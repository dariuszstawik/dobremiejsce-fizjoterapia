import PageTemplate from "../components/page-template";

const DESCRIPTION =
  "Diagnostyka HINE w Katowicach – badanie neurologiczne niemowląt w wieku 2–24 miesięcy, ocena rozwoju psychomotorycznego i omówienie wyników z rodzicami. Dobre Miejsce, tel. 577 611 464.";

export const metadata = {
  title: "Diagnostyka HINE Katowice | Dobre Miejsce",
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Diagnostyka HINE Katowice | Dobre Miejsce",
    description: DESCRIPTION,
    url: "https://dobremiejsce-fizjoterapia.pl/diagnostyka-hine",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/dm4-1.jpg",
        width: 1200,
        height: 800,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function DiagnostykaHINE() {
  return (
    <PageTemplate
      title={
        <>
          Diagnostyka HINE Katowice – wczesne wsparcie w&nbsp;rozwoju Twojego
          dziecka
        </>
      }
      lead="Zastanawiasz się, czy rozwój Twojego maluszka przebiega prawidłowo? Test HINE (Hammersmith Infant Neurological Examination) to standaryzowane badanie neurologiczne niemowląt. Służy do oceny rozwoju psychomotorycznego i pozwala wcześnie zauważyć ewentualne nieprawidłowości."
      img="/dm4-1.webp"
      alt="Diagnostyka HINE w Katowicach"
      bannerBody="Jeśli masz pytania dotyczące rozwoju Twojego niemowlęcia, umów się na badanie HINE. Po badaniu omówimy z Tobą wyniki i ewentualne dalsze kroki."
    >
      <h2>Czym jest test HINE?</h2>
      <p>To nieinwazyjne badanie neurologiczne, które:</p>
      <ul>
        <li>jest przeznaczone dla dzieci w wieku 2–24 miesięcy,</li>
        <li>służy do oceny rozwoju psychomotorycznego,</li>
        <li>pozwala wcześnie zauważyć nieprawidłowości,</li>
        <li>polega na obserwacji i delikatnym badaniu dziecka,</li>
        <li>daje podstawę do zaplanowania terapii.</li>
      </ul>

      <h2>Co wyróżnia test HINE?</h2>
      <p>Test HINE:</p>
      <ul>
        <li>
          ma wysoką czułość we wczesnym rozpoznawaniu ryzyka mózgowego
          porażenia dziecięcego,
        </li>
        <li>pozwala różnicować zaburzenia rozwojowe,</li>
        <li>umożliwia porównanie wyników w kolejnych badaniach,</li>
        <li>pomaga przewidywać możliwe ścieżki rozwojowe,</li>
        <li>wspiera planowanie ukierunkowanej terapii.</li>
      </ul>

      <h2>Jak przebiega badanie?</h2>
      <p>Podczas diagnostyki HINE oceniamy:</p>
      <ul>
        <li>napięcie mięśniowe,</li>
        <li>wzorce ruchowe,</li>
        <li>reakcje posturalne,</li>
        <li>odruchy neurologiczne,</li>
        <li>rozwój motoryczny,</li>
        <li>zachowanie i stan świadomości dziecka.</li>
      </ul>

      <h2>Co po badaniu?</h2>
      <p>Na podstawie wyników testu HINE:</p>
      <ul>
        <li>przedstawiamy szczegółową ocenę rozwoju dziecka,</li>
        <li>określamy mocne i słabe strony w rozwoju,</li>
        <li>tworzymy indywidualny plan terapii,</li>
        <li>ustalamy konkretne cele terapeutyczne,</li>
        <li>planujemy harmonogram kolejnych kontroli.</li>
      </ul>

      <h2>Wsparcie dla rodziców</h2>
      <p>Po badaniu:</p>
      <ul>
        <li>omawiamy wyniki badania,</li>
        <li>wyjaśniamy znaczenie poszczególnych obserwacji,</li>
        <li>odpowiadamy na pytania,</li>
        <li>pokazujemy, jak wspierać rozwój dziecka w domu,</li>
        <li>umawiamy kolejne konsultacje, jeśli są potrzebne.</li>
      </ul>

      <h2>Diagnostyka HINE Katowice: kiedy warto wykonać test?</h2>
      <p>Badanie warto rozważyć szczególnie w przypadku:</p>
      <ul>
        <li>wcześniactwa,</li>
        <li>komplikacji okołoporodowych,</li>
        <li>niepokojących objawów w rozwoju,</li>
        <li>potrzeby profilaktycznej kontroli rozwoju,</li>
        <li>występowania czynników ryzyka rozwojowego.</li>
      </ul>

      <h2>Kto przeprowadza badanie?</h2>
      <p>
        W Dobrym Miejscu diagnostykę HINE przeprowadzają certyfikowane
        fizjoterapeutki, które na co dzień pracują z najmłodszymi pacjentami.
      </p>
    </PageTemplate>
  );
}
