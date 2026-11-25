import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title: "Kamila Tomaszkiewicz - psycholog dziecięcy Katowice | Dobre Miejsce",
  description:
    "Kamila Tomaszkiewicz - psycholog dziecięcy Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Kamila Tomaszkiewicz - psycholog dziecięcy Katowice | Dobre Miejsce",
    description:
      "Kamila Tomaszkiewicz - psycholog dziecięcy Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/kamila-tomaszkiewicz",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/kamila-tomaszkiewicz.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function KamilaTomaszkiewicz() {
  return (
    <SpecialistProfile
      name="Kamila Tomaszkiewicz"
      role="Psycholog"
      photo="/kamila-tomaszkiewicz.webp"
      intro="Ukończyłam studia psychologiczne na Uniwersytecie Śląskim w Katowicach. Od 7 lat pracuję z dziećmi, młodzieżą i ich rodzicami. Prowadzę zajęcia i konsultacje indywidualne, a także treningi umiejętności społecznych i warsztaty dla rodziców. Cały czas staram się aktualizować i wzbogacać swoją wiedzę i umiejętności."
    >
      <p>
        W mojej pracy najważniejsza dla mnie jest dobra relacja z osobami,
        które zwracają się do mnie po wsparcie, interdyscyplinarne podejście,
        zwracanie uwagi na mocne strony, nie skupianie się tylko na trudnościach
        i deficytach, a także wiara w to, że warto szukać rozwiązań dla
        wszelkich problemów i dbać o jakość życia swoją i swoich bliskich :)
      </p>
    </SpecialistProfile>
  );
}
