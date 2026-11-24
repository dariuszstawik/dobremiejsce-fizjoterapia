// Dane sekcji strony głównej (treści z makiety strona-glowna-v6, zatwierdzone).

// „W czym możemy pomóc?” – grupy wiekowe.
// radius – organiczny kształt zdjęcia; pos – kadrowanie (object-position).
export const AGE_GROUPS = [
  {
    title: "Niemowlę",
    age: "0–12 miesięcy",
    img: "/home/baby.jpg",
    width: 1300,
    height: 861,
    pos: "30% 45%",
    radius: "58% 42% 54% 46% / 48% 56% 44% 52%",
    alt: "Noworodek podczas fizjoterapii",
    text: "Asymetria i przekrzywiona główka, wzmożone lub obniżone napięcie mięśni, wcześniactwo, kłopoty ze ssaniem i karmieniem, kolki i ulewanie.",
    links: [
      { label: "Fizjoterapia niemowląt", href: "/rehabilitacja-noworodkow" },
      { label: "Rehabilitacja wcześniaków", href: "/rehabilitacja-wczesniakow" },
      { label: "Diagnostyka HINE i Prechtla", href: "/diagnostyka-hine" },
      { label: "Neurologopedia", href: "/neurologopeda-katowice" },
      { label: "Osteopatia", href: "/osteopata-dzieciecy" },
      { label: "Terapia oddechowa", href: "/terapia-oddechowa" },
    ],
  },
  {
    title: "Maluch",
    age: "1–3 lata",
    img: "/home/toddler.jpg",
    width: 1200,
    height: 801,
    pos: "40% 40%",
    radius: "44% 56% 40% 60% / 58% 42% 58% 42%",
    alt: "Maluch bawiący się zabawką sensoryczną",
    text: "Opóźniony rozwój ruchowy, dziecko mało mówi, nadwrażliwość na dźwięki, dotyk lub ubrania.",
    links: [
      // brak osobnej podstrony fizjoterapii małych dzieci – kierujemy do fizjoterapii niemowląt
      { label: "Fizjoterapia", href: "/rehabilitacja-noworodkow" },
      { label: "Wady postawy", href: "/terapia-wad-postawy-u-dzieci" },
      { label: "Neurologopedia", href: "/neurologopeda-katowice" },
      { label: "Integracja sensoryczna", href: "/terapia-si-w-katowicach" },
      { label: "Osteopatia", href: "/osteopata-dzieciecy" },
    ],
  },
  {
    title: "Przedszkolak i uczeń",
    age: "3–12 lat",
    img: "/home/posture.jpg",
    width: 1170,
    height: 1170,
    pos: "50% 55%",
    radius: "52% 48% 62% 38% / 40% 54% 46% 60%",
    alt: "Dziecko podczas ćwiczeń korekcyjnych",
    text: "Wady postawy i stóp, wady wymowy, trudności z koordynacją i koncentracją.",
    links: [
      { label: "Wady postawy", href: "/terapia-wad-postawy-u-dzieci" },
      { label: "Wkładki ortopedyczne", href: "/wkladki-ortopedyczne-igli-junior" },
      { label: "Logopedia", href: "/neurologopeda-katowice" },
      { label: "Integracja sensoryczna", href: "/terapia-si-w-katowicach" },
      { label: "Trening personalny", href: "/trener-personalny-dla-dzieci" },
    ],
  },
  {
    title: "Nastolatek",
    age: "12+ lat",
    img: "/home/ortho.jpg",
    width: 1300,
    height: 867,
    pos: "50% 50%",
    radius: "40% 60% 46% 54% / 56% 40% 60% 44%",
    alt: "Terapia ortopedyczna nogi",
    text: "Skolioza i wady postawy, kontuzje sportowe, powrót do sprawności po operacji.",
    links: [
      { label: "Terapia skolioz FITS", href: "/terapia-wad-postawy-u-dzieci" },
      { label: "Fizjoterapia sportowa i ortopedyczna", href: "/fizjoterapia-sportowa" },
      { label: "Osteopatia", href: "/osteopata-dzieciecy" },
    ],
  },
];
