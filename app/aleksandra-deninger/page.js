import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title:
    "Aleksandra Deninger - fizjoterapeuta dzieci w Katowicach | Dobre Miejsce",
  description:
    "Aleksandra Deninger - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Aleksandra Deninger - fizjoterapeuta dzieci",
    description:
      "Aleksandra Deninger - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/aleksandra-deninger",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/aleksandra-deninger.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function AleksandraDeninger() {
  return (
    <SpecialistProfile
      name="Aleksandra Deninger"
      role="Fizjoterapeuta dziecięcy Katowice"
      photo="/aleksandra-deninger.webp"
      intro="Jestem fizjoterapeutką, absolwentką Śląskiego Uniwersytetu Medycznego w Katowicach. Ukończyłam również podyplomowe studia z zakresu przygotowywania pedagogicznego, a także integracji sensorycznej. Posiadam ponad dziesięcioletnie doświadczenie w pracy z dziećmi, a w ostatnim czasie szczególnie skupiam się na pracy z niemowlętami i małymi dziećmi. Od początku swojej drogi zawodowej szczególnie bliska jest mi fizjoterapia pediatryczna oraz wspieranie dziecka w osiąganiu kolejnych etapów rozwoju ruchowego."
    >
      <p>
        Pracowałam w różnych środowiskach – w placówkach ochrony zdrowia,
        prywatnych gabinetach, przedszkolu terapeutycznym oraz szkołach
        z oddziałami integracyjnymi. Dzięki temu mam szerokie doświadczenie
        w pracy zarówno z niemowlętami, jak i starszymi dziećmi z różnorodnymi
        trudnościami rozwojowymi, neurologicznymi i ortopedycznymi.
      </p>
      <p>
        W swojej pracy zajmuję się m.in. zaburzeniami rozwoju ruchowego,
        nieprawidłowym rozkładem napięcia mięśniowego, wadami postawy, wadami
        wrodzonymi, zespołami genetycznymi i innymi zaburzeniami rozwojowymi.
        Szczególnie ważna jest dla mnie wczesna diagnostyka i uważna obserwacja
        dziecka. Podczas spotkania patrzę nie tylko na pojedynczy objaw, ale na
        dziecko jako całość - jego sposób poruszania się, jakość ruchu, napięcie
        mięśniowe, możliwości i ograniczenia oraz codzienne funkcjonowanie.
      </p>
      <p>
        Dużą wagę przykładam również do współpracy z rodzicami. Wierzę, że
        terapia dziecka nie kończy się w gabinecie, dlatego przekazuję rodzicom
        konkretne i zrozumiałe wskazówki, które mogą wykorzystać podczas
        codziennej opieki, pielęgnacji i zabawy.
      </p>
      <p>
        Nieustannie rozwijam swoje kompetencje. Ukończyłam liczne szkolenia
        z zakresu neurorozwoju niemowląt i dzieci, diagnostyki rozwoju,
        neurologii dziecięcej i terapii pediatrycznej. Szczególnie interesuje
        mnie okres od urodzenia do pierwszych lat życia, kiedy rozwój dziecka
        jest niezwykle dynamiczny, a odpowiednio dobrane wsparcie może mieć
        ogromne znaczenie.
      </p>
      <p>
        Moim kolejnym kierunkiem rozwoju zawodowego jest fizjoterapia
        uroginekologiczna oraz opieka nad kobietą w okresie ciąży i po porodzie.
        Jest to dla mnie naturalne rozszerzenie dotychczasowej pracy z dziećmi –
        pozwala spojrzeć na zdrowie kobiety i dziecka w sposób całościowy, od
        okresu ciąży, przez poród i połóg, aż po pierwsze lata życia dziecka.
        W planach zawodowych mam rozszerzenie warsztatu o fizjoterapię kobiet
        w ciąży, przygotowanie do porodu, połogu oraz powrotu do sprawności po
        porodzie.
      </p>
      <p>
        W pracy najważniejsze są dla mnie uważność, indywidualne podejście
        i szacunek do pacjenta oraz jego rodziny. Chcę, aby każda osoba, która
        trafia pod moją opiekę, czuła się wysłuchana, otrzymała jasne informacje
        i miała poczucie, że terapia jest rzeczywiście dopasowana do jej
        potrzeb. Chętnie rozwiewam wszelkie wątpliwości rodziców oraz zachęcam
        do zadawania wielu pytań, bo rzetelna wiedza koi troski i pozwala skupić
        się na radości z rodzicielstwa.
      </p>
    </SpecialistProfile>
  );
}
