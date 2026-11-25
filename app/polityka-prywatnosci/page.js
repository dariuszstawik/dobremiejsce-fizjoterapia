import { Container, Eyebrow } from "../components/ui";

export const metadata = {
  title: "Polityka prywatności | Dobre Miejsce",
  description:
    "Dbamy o Twoją prywatność. Na stronie znajdziesz informacje o tym, jakie dane gromadzimy na naszej stronie i w jakim celu.",
};

export default function PolitykaPrywatnosci() {
  return (
    <section className="bg-white">
      <Container className="pb-section pt-[clamp(32px,4.5vw,56px)]">
        <div className="mx-auto max-w-[760px]">
          <header className="mb-8">
            <Eyebrow>Dobre Miejsce – fizjoterapia dzieci</Eyebrow>
            <h1 className="mt-2 text-h1-sub text-ink-heading">
              Polityka prywatności
            </h1>
          </header>

          <div className="prose-dm">
            <p>
              Dbamy o Twoją prywatność. Poniżej znajdziesz informacje o tym,
              jakie dane gromadzimy na naszej stronie i w jakim celu.
            </p>

            <h2>1. Administrator danych osobowych</h2>
            <p>
              Administratorem danych osobowych jest:
              <br />
              <strong>Dobre Miejsce Fizjoterapia Dzieci sp. z o.o.</strong>
              <br />
              ul. Gen. Zygmunta Waltera Jankego 48/1
              <br />
              40-612 Katowice{" "}
            </p>

            <h2>2. Zakres i cel przetwarzania danych</h2>
            <p>
              Nasza strona korzysta z narzędzia{" "}
              <strong>Google Analytics</strong> w celu analizowania statystyk
              odwiedzin i sposobu korzystania z witryny. Dzięki temu możemy
              lepiej dostosować treści do potrzeb użytkowników.
            </p>
            <p>Google Analytics może zbierać dane takie jak:</p>
            <ul>
              <li>adres IP (anonimizowany),</li>
              <li>
                informacje o urządzeniu, systemie operacyjnym i przeglądarce,
              </li>
              <li>dane o czasie odwiedzin i przeglądanych podstronach.</li>
            </ul>
            <p>
              Nie zbieramy żadnych danych umożliwiających identyfikację
              użytkowników. Na stronie nie ma formularzy kontaktowych ani
              możliwości pozostawienia danych osobowych.
            </p>

            <h2>3. Pliki cookies</h2>
            <p>
              Strona korzysta z plików <strong>cookies</strong>, które
              umożliwiają działanie Google Analytics. Przy pierwszej wizycie
              wyświetlany jest baner cookies, który pozwala użytkownikowi
              wyrazić zgodę na wykorzystanie plików cookies do celów
              analitycznych.
            </p>
            <p>Użytkownik może:</p>
            <ul>
              <li>zaakceptować lub odrzucić zbędne pliki cookies,</li>
              <li>
                zmienić ustawienia cookies w przeglądarce w dowolnym momencie.
              </li>
            </ul>

            <h2>4. Udostępnianie danych</h2>
            <p>
              Dane zbierane przez Google Analytics są przekazywane firmie{" "}
              <strong>Google LLC</strong>, która działa jako podmiot
              przetwarzający dane na podstawie zawartej umowy powierzenia
              danych. Dane mogą być przechowywane na serwerach zlokalizowanych
              poza Europejskim Obszarem Gospodarczym, przy czym Google zapewnia
              stosowanie odpowiednich mechanizmów zabezpieczających (np.
              standardowych klauzul umownych).
            </p>
            <p>
              Dostęp do danych mają wyłącznie osoby upoważnione przez
              Administratora w celu obsługi strony internetowej i analizy
              statystyk odwiedzin.
            </p>

            <h2>5. Środki bezpieczeństwa</h2>
            <p>
              W celu ochrony danych oraz zapewnienia bezpiecznego korzystania ze
              strony, stosujemy następujące środki techniczne i organizacyjne:
            </p>
            <ul>
              <li>
                certyfikat SSL – zapewniający szyfrowanie połączenia między
                użytkownikiem a stroną,
              </li>
              <li>
                regularna aktualizacja haseł dostępowych do systemów
                administracyjnych,
              </li>
              <li>
                aktualizacja oprogramowania strony w miarę potrzeb i
                pojawiających się aktualizacji bezpieczeństwa.
              </li>
            </ul>

            <h2>6. Twoje prawa</h2>
            <p>Zgodnie z RODO przysługują Ci następujące prawa:</p>
            <ul>
              <li>prawo dostępu do danych,</li>
              <li>prawo sprostowania danych,</li>
              <li>prawo ograniczenia przetwarzania,</li>
              <li>prawo sprzeciwu wobec przetwarzania danych,</li>
              <li>
                prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych
                Osobowych, jeśli uznasz, że przetwarzanie danych narusza
                przepisy prawa.
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
