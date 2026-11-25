import SpecialistProfile from "../components/specialist-profile";

export const metadata = {
  title: "Katarzyna Gruszecki - trenerka personalna Katowice | Dobre Miejsce",
  description:
    "Katarzyna Gruszecki - trenerka personalna Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Katarzyna Gruszecki - trenerka personalna Katowice | Dobre Miejsce",
    description:
      "Katarzyna Gruszecki - trenerka personalna Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/katarzyna-loranc",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/katarzyna-loranc-sm.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function KatarzynaLoranc() {
  return (
    <SpecialistProfile
      name="Katarzyna Gruszecki"
      role="Trenerka personalna"
      photo="/katarzyna-loranc-sm.webp"
      intro="Na co dzień prowadzę treningi indywidualne oraz zajęcia grupowe, w których skupiam się na bezpiecznym wprowadzaniu ruchu, rozwijaniu siły, sprawności oraz świadomości ciała."
    >
      <p>
        Pracowałam z dziećmi i młodzieżą, prowadząc zajęcia ogólnorozwojowe,
        które łączyły elementy piłki ręcznej z ćwiczeniami poprawiającymi
        koordynację, równowagę, stabilizację i siłę. Uważam, że aktywność
        fizyczną warto wprowadzać i uczyć od najmłodszych lat, bo to podstawa
        prawidłowego rozwoju i zdrowych nawyków.
      </p>
      <p>
        Podczas zajęć stawiam na bezpieczeństwo, indywidualne podejście i dobrą
        atmosferę, tak aby dzieci chętnie uczestniczyły w ćwiczeniach i czerpały
        z nich radość.
      </p>
    </SpecialistProfile>
  );
}
