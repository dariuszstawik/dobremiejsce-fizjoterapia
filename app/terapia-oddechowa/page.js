import Link from "next/link";
import PageTemplate from "../components/page-template";

export const metadata = {
  title:
    "Terapia oddechowa noworodków, niemowląt i małych dzieci | Dobre Miejsce",
  description:
    "Terapia oddechowa noworodków, niemowląt i małych dzieci w Katowicach – ocena oddychania, techniki manualne, metoda AFE. Dobre Miejsce, tel. 577 611 464.",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Terapia oddechowa noworodków, niemowląt i małych dzieci | Dobre Miejsce",
    description:
      "Terapia oddechowa noworodków, niemowląt i małych dzieci w Katowicach – ocena oddychania, techniki manualne, metoda AFE. Dobre Miejsce, tel. 577 611 464.",
    url: "https://dobremiejsce-fizjoterapia.pl/terapia-oddechowa",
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

export default function TerapiaOddechowa() {
  return (
    <PageTemplate
      title="Terapia oddechowa noworodków, niemowląt i małych dzieci"
      lead="Czy Twoje dziecko ma trudności z oddychaniem, męczy się szybko podczas karmienia lub ma częste infekcje dróg oddechowych? Może to być związane z zaburzeniami mechaniki oddechowej. W Dobrym Miejscu w Katowicach prowadzimy terapię oddechową noworodków, niemowląt i małych dzieci."
      img="/baby-hero.jpg"
      alt="Terapia oddechowa w Katowicach"
      bannerBody="Jeśli masz pytania dotyczące oddychania Twojego dziecka, umów się na konsultację oddechową."
    >
      <h2>Kiedy warto zgłosić się na terapię oddechową?</h2>
      <p>Terapia oddechowa może być pomocna w przypadku dzieci, które:</p>
      <ul>
        <li>urodziły się przedwcześnie,</li>
        <li>
          przeszły choroby układu oddechowego (np. zapalenie płuc, RSV,
          COVID-19),
        </li>
        <li>zmagają się z dysplazją oskrzelowo-płucną,</li>
        <li>mają zdiagnozowaną przepuklinę przeponową,</li>
        <li>przebyły zabiegi kardiochirurgiczne,</li>
        <li>
          mają wady w budowie klatki piersiowej (np. klatkę lejkowatą, kurzą),
        </li>
        <li>
          wykazują zaburzenia mechaniki oddechowej, takie jak spłycenie
          oddechu, zbyt szybki oddech, napięcie w obrębie klatki piersiowej.
        </li>
      </ul>

      <h2>Kto prowadzi terapię i jakie metody stosuje?</h2>
      <p>
        W Dobrym Miejscu terapię oddechową prowadzi{" "}
        <Link href="/kamila-wlodarczyk">Kamila Włodarczyk</Link>,
        fizjoterapeutka pediatryczna, pracuje
        z noworodkami i niemowlętami, również w warunkach szpitalnych – m.in.
        w Górnośląskim Centrum Zdrowia Dziecka. Podczas terapii wykorzystuje
        m.in. metodę zwiększania przepływu oddechowego AFE (Augmentation Flow
        Expiration) – technikę, której celem jest:
      </p>
      <ul>
        <li>wspomaganie oczyszczania dróg oddechowych z wydzieliny,</li>
        <li>poprawa wentylacji płuc,</li>
        <li>regulacja rytmu oddechowego,</li>
        <li>wspieranie prawidłowego toru oddechowego.</li>
      </ul>

      <h2>Na czym polega terapia?</h2>
      <p>
        Terapię dostosowujemy do potrzeb dziecka – jego
        wieku, stanu zdrowia oraz historii choroby. Zajęcia przebiegają
        w spokojnej, bezpiecznej atmosferze, z uwzględnieniem komfortu zarówno
        dziecka, jak i rodziców.
      </p>
      <p>Podczas spotkania:</p>
      <ul>
        <li>oceniamy mechanikę klatki piersiowej i sposób oddychania,</li>
        <li>pracujemy technikami manualnymi wspomagającymi oddychanie,</li>
        <li>uczymy rodziców, jak wspierać oddech dziecka w domu.</li>
      </ul>

      <h2>Dlaczego warto rozpocząć terapię jak najwcześniej?</h2>
      <p>
        Układ oddechowy najmłodszych dzieci jest bardzo wrażliwy i podatny na
        zaburzenia. Wczesna interwencja:
      </p>
      <ul>
        <li>poprawia jakość oddechu i snu,</li>
        <li>zapobiega częstym infekcjom dróg oddechowych,</li>
        <li>wspiera rozwój motoryczny i poznawczy,</li>
        <li>zmniejsza ryzyko powikłań i hospitalizacji.</li>
      </ul>

      <h2>Wspieramy nie tylko dzieci, ale i rodziców</h2>
      <p>
        Rozumiemy, jak trudne mogą być pierwsze miesiące życia dziecka
        z problemami oddechowymi. Dlatego:
      </p>
      <ul>
        <li>tłumaczymy przebieg terapii,</li>
        <li>odpowiadamy na pytania i wątpliwości,</li>
        <li>
          wspieramy emocjonalnie rodziców, dając im narzędzia do codziennego
          wspierania dziecka.
        </li>
      </ul>
    </PageTemplate>
  );
}
