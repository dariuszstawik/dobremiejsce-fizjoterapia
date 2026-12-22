// Galeria (/galeria) – zdjęcia z sesji w nowym gabinecie (ul. Waltera-Jankego 48/1).
// Źródła: design-ref/assets/nowe-foto/_DSC*.jpg → public/galeria/*.webp (1600 px).
// Opisy alt są neutralne – imiona osób do uzupełnienia po potwierdzeniu przez gabinet (PLAN.md).
const W = 1600;
const H = 1068;

export const GALLERY_GROUPS = [
  {
    id: "wejscie",
    title: "Wejście",
    photos: [
      { src: "/galeria/wejscie-do-budynku.webp", alt: "Wejście do budynku przy ul. Waltera-Jankego 48 z tablicą Dobrego Miejsca" },
      { src: "/galeria/wejscie-do-gabinetu.webp", alt: "Wejście do gabinetu z podświetlanym napisem Dobre Miejsce" },
    ],
  },
  {
    id: "sale-terapii",
    title: "Sale terapii",
    photos: [
      { src: "/galeria/sala-terapii-1.webp", alt: "Sala terapii z matą, lustrem i regałem z zabawkami" },
      { src: "/galeria/sala-terapii-2.webp", alt: "Sala terapii z regałem, piłką i fotelem przy oknie" },
      { src: "/galeria/sala-terapii-3.webp", alt: "Sala terapii z fotelami, piłkami i pufą" },
      { src: "/galeria/gabinet-z-lezanka-1.webp", alt: "Gabinet z leżanką terapeutyczną i stolikiem" },
      { src: "/galeria/gabinet-z-lezanka-2.webp", alt: "Gabinet z leżanką terapeutyczną, biurkiem i szafą" },
    ],
  },
  {
    id: "sala-si",
    title: "Sala integracji sensorycznej",
    photos: [
      { src: "/galeria/sala-si.webp", alt: "Sala integracji sensorycznej ze ścianką wspinaczkową, trampoliną i podwieszeniem" },
      { src: "/galeria/sala-si-zajecia.webp", alt: "Fizjoterapeuta z dzieckiem podczas ćwiczeń na równoważni w sali ruchowej" },
    ],
  },
  {
    id: "poczekalnia",
    title: "Poczekalnia",
    photos: [{ src: "/galeria/poczekalnia.webp", alt: "Poczekalnia z kanapą i stolikiem" }],
  },
  {
    id: "zespol",
    title: "Zespół przy pracy",
    photos: [
      { src: "/galeria/zajecia-z-dziecmi-1.webp", alt: "Dwie fizjoterapeutki podczas zajęć z niemowlęciem i małymi dziećmi" },
      { src: "/galeria/zajecia-z-dziecmi-2.webp", alt: "Fizjoterapeutki z niemowlęciem i dziećmi bawiącymi się zabawkami" },
      { src: "/galeria/zajecia-z-niemowleciem.webp", alt: "Fizjoterapeutka z niemowlęciem podczas zajęć na macie" },
      { src: "/galeria/przed-gabinetem.webp", alt: "Dwie fizjoterapeutki Dobrego Miejsca przed budynkiem gabinetu" },
    ],
  },
].map((group) => ({
  ...group,
  photos: group.photos.map((p) => ({ width: W, height: H, ...p })),
}));
