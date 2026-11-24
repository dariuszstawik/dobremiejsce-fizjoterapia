// Dane strony O nas (treści z makiety o-nas-v2, zatwierdzone).
// Otwarte kwestie treści (KIF, psycholog) – design-ref/ZMIANY-TRESCI.md i PLAN.md.
import { TEAM_SIZE } from "./home";

export const ABOUT_INTRO = `Dobre Miejsce założyły dwie fizjoterapeutki dziecięce, Kamila Włodarczyk i Martyna Cesarczyk. Dziś to zespół ${TEAM_SIZE} specjalistów, którzy wspierają rozwój dzieci od pierwszych dni życia po wiek nastoletni. Poznaj naszą historię, sposób pracy i ludzi, którzy tworzą to miejsce.`;

// „Jak zmieniło się Dobre Miejsce”
export const HISTORY = {
  text: "Zaczynałyśmy we dwie, jako fizjoterapeutki dziecięce pracujące z najmłodszymi pacjentami: wcześniakami i niemowlętami. Z czasem rodzice zaczęli przychodzić do nas z kolejnymi pytaniami, a my zaczęłyśmy zapraszać do współpracy specjalistów, którzy mogli na nie odpowiedzieć.",
  then: {
    label: "Na początku",
    value: "2 fizjoterapeutki",
    text: "Rehabilitacja wcześniaków i niemowląt, diagnostyka rozwoju.",
  },
  now: {
    label: "Dziś",
    value: `${TEAM_SIZE} specjalistów`,
    text: "Fizjoterapia, neurologopedia i logopedia, integracja sensoryczna, osteopatia, psycholog i trening. Dla dzieci od pierwszych dni życia po nastolatków, a także dla dorosłych.",
  },
  // Film z Facebooka – ładowany dopiero po kliknięciu (fasada, bez cookies Facebooka wcześniej)
  videoSrc:
    "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1081272764346283%2F&show_text=false&width=267&t=0",
  videoUrl: "https://www.facebook.com/reel/1081272764346283/",
};

// „Opieka od pierwszych dni życia” – 3 zdjęcia gabinetu
export const CARE_PHOTOS = [
  {
    src: "/about/interior.jpg",
    width: 958,
    height: 1300,
    alt: "Wnętrze gabinetu",
    pos: "50% 50%",
    radius: "52% 48% 62% 38% / 40% 54% 46% 60%",
  },
  {
    src: "/about/dobremiejsce011.jpg",
    width: 1195,
    height: 976,
    alt: "Dziewczynka bawiąca się zabawką manipulacyjną",
    pos: "35% 50%",
    radius: "40% 60% 46% 54% / 56% 40% 60% 44%",
  },
  {
    src: "/about/si.jpg",
    width: 1170,
    height: 1170,
    alt: "Dziecko podczas zabawy sensorycznej",
    pos: "50% 50%",
    radius: "58% 42% 54% 46% / 48% 56% 44% 52%",
  },
];

// „Jak pracujemy” na O nas – 3 karty wartości (ikony przypisane w komponencie)
export const VALUES = [
  {
    key: "indywidualnie",
    title: "Indywidualne podejście",
    text: "Szanujemy indywidualność każdego dziecka i dajemy jej wybrzmieć — w naszym podejściu to terapeuta dopasowuje się do potrzeb pacjenta i podąża za nimi.",
  },
  {
    key: "plan",
    title: "Plan terapii",
    text: "Pracę z dzieckiem zaczynamy od diagnozy. Na jej podstawie ustalamy plan terapii, a jego przebieg na bieżąco konsultujemy z rodzicami.",
  },
  {
    key: "rodzina",
    title: "Rodzina jest dla nas ważna",
    text: "Każdy Rodzic, który jest zaniepokojony rozwojem swojego malucha, bądź potrzebuje profilaktycznej wizyty lub wsparcia w kwestiach czynności pielęgnacyjnych jest u nas miło widziany.",
  },
];
