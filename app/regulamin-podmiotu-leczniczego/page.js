import { Container } from "../components/ui";

export const metadata = {
  title: "Regulamin organizacyjny | Dobre Miejsce",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Regulamin organizacyjny | Dobre Miejsce",
    url: "https://dobremiejsce-fizjoterapia.pl/regulamin-podmiotu-leczniczego",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RegulaminPage() {
  return (
    <section className="bg-white">
      <Container className="pb-section pt-[clamp(32px,4.5vw,56px)]">
        <div className="mx-auto max-w-[760px]">
          <header className="mb-10">
            <h1 className="text-h1-sub text-ink-heading">
              Regulamin organizacyjny
            </h1>
            <p className="mt-3 text-lg font-semibold text-ink">
              Podmiotu Leczniczego
            </p>
            <p className="mt-1 font-semibold text-ink">
              „DOBRE MIEJSCE FIZJOTERAPIA DZIECI SP. Z O.O.”
            </p>
            <p className="mt-1 text-ink-muted">z siedzibą w Katowicach</p>
          </header>

          <div className="prose-dm">
            <p>
              Niniejszy regulamin został ustalony na podstawie art. 23 ust. 1
              oraz art. 24 ust. 1 ustawy z dnia 15 kwietnia 2011 r. o
              działalności leczniczej przez kierownika podmiotu leczniczego.
            </p>

            <Section title="§1. Postanowienia ogólne">
              <p>
                Niniejszy regulamin określa sposób i warunki udzielania
                świadczeń zdrowotnych przez podmiot leczniczy działający pod
                nazwą: „DOBRE MIEJSCE FIZJOTERAPIA DZIECI SP. Z O.O.” z siedzibą
                w Katowicach.
              </p>

              <p>Ilekroć w niniejszym regulaminie jest mowa o:</p>

              <ul>
                <li>
                  <strong>Kierowniku</strong> – kierownik podmiotu leczniczego,
                  o którym mowa w §9;
                </li>
                <li>
                  <strong>Monitoringu</strong> – monitoring wizyjny prowadzony w
                  Zakładzie Leczniczym;
                </li>
                <li>
                  <strong>Podmiocie Leczniczym</strong> – „DOBRE MIEJSCE
                  FIZJOTERAPIA DZIECI SP. Z O.O.”;
                </li>
                <li>
                  <strong>Regulaminie</strong> – niniejszy regulamin;
                </li>
                <li>
                  <strong>Zakładzie Leczniczym</strong> – zakład leczniczy
                  „DOBRE MIEJSCE”.
                </li>
              </ul>

              <p>
                Podmiot Leczniczy działa na podstawie Regulaminu oraz
                obowiązującego prawa, w szczególności ustaw o działalności
                leczniczej, zawodzie fizjoterapeuty oraz prawach pacjenta.
              </p>
            </Section>
            <Section title="§2. Szczegółowe oznaczenie podmiotu leczniczego">
              <p>
                Podmiot leczniczy prowadzony jest w formie spółki z ograniczoną
                odpowiedzialnością pod nazwą „DOBRE MIEJSCE FIZJOTERAPIA DZIECI
                SP. Z O.O.” z siedzibą w Katowicach.
              </p>

              <ul>
                <li>Adres: ul. Jankego 48 lok. 1, 40-612 Katowice</li>
                <li>NIP: 9542896233</li>
                <li>REGON: 54300371300000</li>
                <li>KRS: 0001200095</li>
                <li>Telefon: 577 611 464</li>
                <li>E-mail: administrator@dobremiejsce-fizjoterapia.pl</li>
                <li>WWW: www.dobremiejsce-fizjoterapia.pl</li>
              </ul>
            </Section>
            <Section title="§3. Cele i zadania podmiotu leczniczego">
              <p>
                Celem Podmiotu Leczniczego jest organizowanie i udzielanie
                ambulatoryjnych świadczeń zdrowotnych z zakresu fizjoterapii.
              </p>

              <ul>
                <li>udzielanie świadczeń fizjoterapeutycznych;</li>
                <li>działania edukacyjne i profilaktyczne;</li>
                <li>współpraca z innymi podmiotami leczniczymi;</li>
                <li>inne zadania wynikające z przepisów prawa.</li>
              </ul>
            </Section>
            <Section title="§4. Struktura organizacyjna zakładu leczniczego">
              <p>
                Podmiot Leczniczy wykonuje działalność leczniczą za pomocą
                Zakładu Leczniczego „DOBRE MIEJSCE”.
              </p>

              <ul>
                <li>001 – Pracownia Fizjoterapii</li>
                <li>002 – Pracownia Fizjoterapii dla dzieci</li>
              </ul>
            </Section>
            <Section title="§5. Rodzaj działalności i zakres świadczeń">
              <ul>
                <li>diagnostyka funkcjonalna;</li>
                <li>kinezyterapia;</li>
                <li>masaże (dorośli);</li>
                <li>fizjoprofilaktyka;</li>
                <li>wydawanie opinii i orzeczeń;</li>
                <li>edukacja pacjentów.</li>
              </ul>
            </Section>
            <Section title="§6. Miejsce udzielania świadczeń">
              <p>
                Świadczenia udzielane są w Zakładzie Leczniczym przy ul. Jankego
                48 lok. 1 w Katowicach oraz w miejscu wezwania pacjenta.
              </p>
            </Section>
            <Section title="§7. Organizacja udzielania świadczeń">
              <ul>
                <li>świadczenia są odpłatne;</li>
                <li>poniedziałek–sobota, 8:00–20:00;</li>
                <li>rejestracja osobista, telefoniczna i online;</li>
                <li>płatność po wizycie (gotówka, karta).</li>
              </ul>
            </Section>
            <Section title="§8–§15. Zasady, odwołania, jakość, dokumentacja, monitoring">
              <p>
                Kolejne paragrafy regulują m.in. zasady punktualności,
                odwoływania wizyt, jakość świadczeń, udostępnianie dokumentacji
                medycznej oraz monitoring wizyjny zgodnie z RODO i ustawą o
                prawach pacjenta.
              </p>
            </Section>
            <Section title="§16. Postanowienia końcowe">
              <p>Regulamin wchodzi w życie z dniem 15 lutego 2026 r.</p>
            </Section>
            <Section title="Załącznik nr 1 – Cennik świadczeń zdrowotnych">
              <table>
                <thead>
                  <tr>
                    <th>Świadczenie</th>
                    <th>Cena brutto</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Pierwsza wizyta diagnostyczna (dzieci)</td>
                    <td>—</td>
                  </tr>
                  <tr>
                    <td>Terapia dzieci po 1. roku życia</td>
                    <td>—</td>
                  </tr>
                </tbody>
              </table>
            </Section>
            <Section title="Załącznik nr 2 – Dokumentacja medyczna">
              <table>
                <thead>
                  <tr>
                    <th>Rodzaj</th>
                    <th>Opłata</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Kopia / wydruk</td>
                    <td>0,59 zł / str.</td>
                  </tr>
                  <tr>
                    <td>Odpis / wyciąg</td>
                    <td>16,95 zł / str.</td>
                  </tr>
                </tbody>
              </table>
            </Section>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Section({ title, children }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
