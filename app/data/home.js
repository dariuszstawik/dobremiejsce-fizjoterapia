// Dane sekcji strony głównej (treści z makiety strona-glowna-v6, zatwierdzone).

// „W czym możemy pomóc?” – grupy wiekowe.
// radius – organiczny kształt zdjęcia; pos – kadrowanie (object-position).
export const AGE_GROUPS = [
  {
    title: "Niemowlę",
    age: "0–12 miesięcy",
    img: "/home/niemowle.webp",
    width: 1600,
    height: 1068,
    pos: "35% 60%",
    radius: "58% 42% 54% 46% / 48% 56% 44% 52%",
    alt: "Fizjoterapeutka z niemowlęciem podczas zajęć na macie",
    text: "Asymetria i przekrzywiona główka, wzmożone lub obniżone napięcie mięśni, wcześniactwo, kłopoty ze ssaniem i karmieniem, kolki i ulewanie.",
    links: [
      { label: "Fizjoterapia niemowląt", href: "/rehabilitacja-noworodkow" },
      {
        label: "Rehabilitacja wcześniaków",
        href: "/rehabilitacja-wczesniakow",
      },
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
      { label: "Fizjoterapia dzieci", href: "/rehabilitacja-noworodkow" },
      { label: "Wady postawy", href: "/terapia-wad-postawy-u-dzieci" },
      { label: "Neurologopedia", href: "/neurologopeda-katowice" },
      { label: "Integracja sensoryczna", href: "/terapia-si-w-katowicach" },
      { label: "Osteopatia", href: "/osteopata-dzieciecy" },
    ],
  },
  {
    title: "Przedszkolak i uczeń",
    age: "3–12 lat",
    img: "/home/sala-ruchowa.webp",
    width: 1600,
    height: 1068,
    pos: "55% 60%",
    radius: "52% 48% 62% 38% / 40% 54% 46% 60%",
    alt: "Fizjoterapeuta z dzieckiem podczas ćwiczeń na równoważni w sali ruchowej",
    text: "Wady postawy i stóp, wady wymowy, trudności z koordynacją i koncentracją.",
    links: [
      { label: "Wady postawy", href: "/terapia-wad-postawy-u-dzieci" },
      {
        label: "Wkładki ortopedyczne",
        href: "/wkladki-ortopedyczne-igli-junior",
      },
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
      {
        label: "Fizjoterapia sportowa i ortopedyczna",
        href: "/fizjoterapia-sportowa",
      },
      { label: "Osteopatia", href: "/osteopata-dzieciecy" },
    ],
  },
];

// „Jak pracujemy” – 4 karty z faktami (ikony przypisane w komponencie HowWeWork).
export const HOW_WE_WORK = [
  {
    key: "specjalnosci",
    title: "Kilka specjalności w jednej placówce",
    text: "W Dobrym Miejscu przyjmują fizjoterapeuci, neurologopedzi, logopedzi, osteopaci i terapeuci integracji sensorycznej. Specjaliści prowadzący terapię jednego dziecka mogą się ze sobą konsultować.",
  },
  {
    key: "noworodki",
    title: "Praca z noworodkami i wcześniakami",
    text: "Przyjmujemy niemowlęta urodzone przedwcześnie i po pobycie na oddziale intensywnej terapii noworodka. Założycielki pracowały na oddziałach szpitalnych dla dzieci.",
  },
  {
    key: "diagnostyka",
    title: "Diagnostyka rozwoju niemowląt",
    text: "Ocenę rozwoju niemowląt prowadzimy m.in. metodami HINE i Prechtla, od pierwszych tygodni życia.",
  },
  {
    key: "zabawa",
    title: "Ćwiczenia w formie zabawy i zalecenia do domu",
    text: "Zajęcia z dziećmi prowadzimy z wykorzystaniem zabawy. Rodzice otrzymują ćwiczenia i wskazówki do wykonywania w domu.",
  },
];

// „Poznaj nasz zespół” – założycielki.
// UWAGA: [w nawiasach] placeholdery do uzupełnienia przed publikacją (design-ref/ZMIANY-TRESCI.md).
export const FOUNDERS = [
  {
    name: "Kamila Włodarczyk",
    role: "Fizjoterapeutka dziecięca, specjalizuje się w terapii wcześniaków",
    bio: "Pracuje w Górnośląskim Centrum Zdrowia Dziecka w Katowicach oraz w Szpitalu Miejskim w Rudzie Śląskiej [sprawdzić], na oddziałach neonatologicznych [sprawdzić]. Prowadzi diagnostykę i terapię niemowląt, w tym metodami [np. NDT-Bobath, HINE – uzupełnić kursy]. Współzałożycielka Dobrego Miejsca.",
    img: "/home/kamila.jpg",
    href: "/kamila-wlodarczyk",
    cta: "więcej o Kamili",
  },
  {
    name: "Martyna Cesarczyk",
    role: "Fizjoterapeutka dziecięca, specjalizuje się w terapii dzieci z mózgowym porażeniem dziecięcym",
    bio: "Pracowała w Górnośląskim Centrum Zdrowia Dziecka w Katowicach oraz w Centrum Terapii Olinek w Warszawie [sprawdzić nazwę]. Prowadzi terapię dzieci [zakres wiekowy / metody – uzupełnić]. Współzałożycielka Dobrego Miejsca.",
    img: "/home/martyna.jpg",
    href: "/martyna-cesarczyk",
    cta: "więcej o Martynie",
  },
];

// Liczba specjalistów – do potwierdzenia (ZMIANY-TRESCI.md)
export const TEAM_SIZE = 15;

// „Jak umówić pierwszą wizytę?” – kroki.
export const FIRST_VISIT_STEPS = [
  {
    title: "Wybierz specjalistę lub zadzwoń",
    text: "Jeśli nie wiesz, do kogo się zgłosić, zadzwoń – pomożemy dobrać specjalistę.",
  },
  {
    title: "Przyjdź na wizytę diagnostyczną",
    text: "Wizyta trwa godzinę: wywiad, badanie i omówienie wyników. Zabierz dokumentację medyczną dziecka.",
  },
  {
    title: "Otrzymaj plan terapii",
    text: "Ustalamy częstotliwość spotkań i ćwiczenia do domu.",
  },
];

// „Przykładowe ceny” (cena od). Pełny cennik: app/cennik/page.js – przy zmianie cen
// sprawdź, czy te wartości nadal są najniższymi cenami w danej kategorii.
export const SAMPLE_PRICES = [
  { name: "Fizjoterapia dzieci", time: "45 min", price: "180 zł" },
  {
    name: "Wizyta diagnostyczna fizjoterapeutyczna",
    time: "1 h",
    price: "230 zł",
  },
  { name: "Terapia integracji sensorycznej", time: "45 min", price: "180 zł" },
  { name: "Logopedia / neurologopedia", time: "30 min", price: "130 zł" },
  { name: "Osteopatia", time: "", price: "230 zł" },
  { name: "Trening personalny dziecka", time: "45 min", price: "150 zł" },
];

// „Najczęściej zadawane pytania” (akordeon, pierwsze pytanie otwarte).
export const FAQ = [
  {
    q: "Do kogo iść najpierw?",
    a: "Najczęściej zaczynamy od wizyty diagnostycznej u fizjoterapeuty lub neurologopedy. W razie wątpliwości zadzwoń – doradzimy.",
  },
  {
    q: "Od jakiego wieku przyjmujecie dzieci?",
    a: "Od pierwszych dni życia, także wcześniaki po wypisie ze szpitala.",
  },
  {
    q: "Czy oferujecie wizyty na NFZ?",
    a: "Nie, wszystkie usługi są prywatne, zgodnie z cennikiem na stronie.",
  },
  {
    q: "Czy przyjmujecie dorosłych?",
    a: "Tak – osteopatia, neurologopedia, logopedia i trening w ciąży i po porodzie.",
  },
];

// Wpisy bloga na stronie głównej (slugi wpisów `blogPost` w Contentful, w tej kolejności).
// Gdy któregoś wpisu nie ma w Contentful, jego miejsce zajmuje najnowszy z pozostałych.
export const FEATURED_BLOG_SLUGS = [
  "kiedy-zglosic-sie-z-dzieckiem-do-logopedy-a-kiedy-do-neurologopedy",
  "kiedy-warto-zglosic-sie-z-niemowlakiem-do-osteopaty",
  "dlaczego-moje-dziecko-obraca-sie-tylko-przez-jeden-bok",
];
