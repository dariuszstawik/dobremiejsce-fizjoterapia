import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title: "Anna Plaszczyk - fizjoterapeuta dzieci w Katowicach | Dobre Miejsce",
  description:
    "Anna Plaszczyk - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Anna Plaszczyk - fizjoterapeuta dzieci",
    description:
      "Anna Plaszczyk - fizjoterapeuta dzieci w Katowicach - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/anna-plaszczyk",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/anna-plaszczyk.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function AnnaPlaszczyk() {
  return (
    <SpecialistProfile
      name="Anna Plaszczyk"
      role="Fizjoterapeuta dziecięcy Katowice"
      photo="/anna-plaszczyk.webp"
      intro="Jestem fizjoterapeutką specjalizującą się w terapii wad postawy, skolioz oraz pracującą w obszarze zaburzeń neurorozwojowych u dzieci i niemowląt."
    >
      <p>
        W pracy stawiam na bezpieczne i naukowo sprawdzone metody - łączę
        nowoczesną kinezyterapię z wiedzą z zakresu neurologii oraz ortopedii
        dziecięcej.
      </p>
      <p>
        <strong>Jak wygląda praca ze mną?</strong>
      </p>
      <ul>
        <li>
          Patrzę na pacjenta globalnie: Szukam przyczyn wady postawy,
          analizując całe ciało - od stóp (metoda GTS Pediatric), przez
          kręgosłup, aż po stawy skroniowo-żuchwowe.
        </li>
        <li>
          Stosuję skuteczne i uznane metody: W terapii skolioz i wad postawy
          pracuję metodą FITS, a u niemowląt i dzieci z zaburzeniami
          neurorozwojowymi wykorzystuję NDT-Bobath.
        </li>
        <li>
          Terapia przez zabawę i partnerstwo: mały pacjent robi największe
          postępy, gdy ćwiczenia sprawiają mu radość. Dbam o to, aby zajęcia
          były przygodą, a rodziców wspieram prostymi wskazówkami i domowym
          planem działania.
        </li>
      </ul>
      <p>
        Mój cel to nie tylko poprawa wyników w badaniach, ale przede wszystkim
        uśmiechnięte dziecko, które jest sprawne i ma pewność siebie w ruchu.
      </p>
    </SpecialistProfile>
  );
}
