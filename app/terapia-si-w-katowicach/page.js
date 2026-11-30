import Link from "next/link";
import PageTemplate from "../components/page-template";
import { CONTACT } from "@/app/data/site";

export const metadata = {
  title: "Integracja sensoryczna: diagnoza i terapia SI Katowice",
  description:
    "Dziecko unika dotyku, jest nadruchliwe lub niezgrabne? Certyfikowani terapeuci SI Martyna Cesarczyk i Jakub Śmistek pomogą Twojemu dziecku. Umów wizytę!",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Integracja sensoryczna: diagnoza i terapia SI Katowice",
    description:
      "Dziecko unika dotyku, jest nadruchliwe lub niezgrabne? Certyfikowani terapeuci SI Martyna Cesarczyk i Jakub Śmistek pomogą Twojemu dziecku. Umów wizytę!",
    url: "https://dobremiejsce-fizjoterapia.pl/terapia-si-w-katowicach",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/home/sala-ruchowa.webp",
        width: 1600,
        height: 1068,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function TerapiaSIWKatowicach() {
  return (
    <PageTemplate
      title={
        <>
          Integracja sensoryczna:
          <br /> diagnoza i terapia SI Katowice
        </>
      }
      lead="Czy Twoje dziecko wydaje się nadmiernie wrażliwe na dźwięki, nie lubi określonych faktur ubrań lub ma trudności z utrzymaniem równowagi? Może to być związane z zaburzeniami integracji sensorycznej. W Dobrym Miejscu w Katowicach pomagamy dzieciom lepiej rozumieć i przetwarzać bodźce z otaczającego świata."
      img="/home/sala-ruchowa.webp"
      alt="Fizjoterapeuta z dzieckiem podczas ćwiczeń na równoważni w sali ruchowej"
      bannerTitle="Integracja sensoryczna Katowice"
      bannerBody="Zapraszamy do kontaktu i umówienia diagnozy SI w naszym gabinecie w Katowicach. Wspólnie zadbamy o harmonijny rozwój Twojego dziecka."
    >
      <h2>Czym jest integracja sensoryczna (SI)?</h2>
      <p>
        To naturalna zdolność mózgu do organizowania i przetwarzania bodźców
        zmysłowych, które docierają do nas z otoczenia. Gdy ten proces nie
        przebiega prawidłowo, dziecko może doświadczać różnych trudności
        w codziennym funkcjonowaniu.
      </p>

      <h2>Kiedy warto rozważyć diagnozę SI?</h2>
      <p>Obserwuj, czy Twoje dziecko:</p>
      <ul>
        <li>unika przytulania lub przeciwnie - zbyt mocno się przytula</li>
        <li>jest nadruchliwe lub wyjątkowo spokojne</li>
        <li>ma trudności z koncentracją i nauką</li>
        <li>nie lubi mycia głowy, czesania, obcinania paznokci</li>
        <li>jest niezgrabne ruchowo lub boi się zabaw na placu zabaw</li>
        <li>reaguje zbyt silnie na dźwięki, światła lub zapachy</li>
        <li>ma problem z ubieraniem się lub jedzeniem</li>
      </ul>

      <h2>Profesjonalna diagnoza SI Katowice</h2>
      <p>
        W Dobrym Miejscu przeprowadzamy szczegółową diagnozę integracji
        sensorycznej, która obejmuje:
      </p>
      <ul>
        <li>wywiad z rodzicami</li>
        <li>obserwację dziecka w różnych aktywnościach</li>
        <li>standaryzowane testy oceniające funkcjonowanie zmysłów</li>
        <li>szczegółowy raport z zaleceniami do pracy w domu</li>
      </ul>

      <h2>Terapia SI w Katowicach - jak pomagamy?</h2>
      <p>
        Nasze zajęcia terapeutyczne są prowadzone w formie ukierunkowanej zabawy
        w specjalnie wyposażonej sali SI. Podczas terapii:
      </p>
      <ul>
        <li>stopniowo wprowadzamy dziecko w świat nowych bodźców</li>
        <li>wzmacniamy jego naturalne mechanizmy adaptacyjne</li>
        <li>poprawiamy koordynację i planowanie ruchowe</li>
        <li>rozwijamy umiejętności potrzebne w przedszkolu i szkole</li>
        <li>wspieramy pewność siebie i samodzielność</li>
      </ul>

      <h2>Wsparcie dla całej rodziny</h2>
      <p>W terapii SI kluczowa jest współpraca z rodzicami. Dlatego:</p>
      <ul>
        <li>uczymy, jak wspierać rozwój sensoryczny w domu</li>
        <li>doradzamy w organizacji przyjaznego środowiska</li>
        <li>regularnie omawiamy postępy dziecka</li>
        <li>odpowiadamy na wszystkie pytania i wątpliwości</li>
      </ul>

      <h2>Doświadczeni terapeuci SI</h2>
      <p>
        Terapią integracji sensorycznej w Dobrym Miejscu zajmuje się dwoje
        doświadczonych specjalistów, którym możesz zaufać.
      </p>
      <p>
        <Link href="/martyna-cesarczyk">Martyna Cesarczyk</Link> -
        fizjoterapeutka dziecięca z bogatym doświadczeniem zdobywanym m.in.
        w Górnośląskim Centrum Zdrowia Dziecka w Katowicach oraz Centrum
        Intensywnej Terapii Olinek w Warszawie. Absolwentka fizjoterapii
        Śląskiego Uniwersytetu Medycznego, studiów podyplomowych z zakresu
        neurorozwojowej terapii dzieci oraz studiów pedagogicznych. Posiada
        certyfikat diagnozy i terapii integracji sensorycznej I i II stopnia –
        dzięki czemu każde dziecko jest u niej w najlepszych rękach.
      </p>
      <p>
        <Link href="/jakub-smistek">Jakub Śmistek</Link> – fizjoterapeuta
        i certyfikowany terapeuta integracji sensorycznej, absolwent
        Uniwersytetu Jana Kochanowskiego w Kielcach. Na co dzień pracuje
        z dziećmi z autyzmem, zespołem Aspergera, MPD, zespołem Downa oraz
        zaburzeniami procesów SI. Każdy plan terapii przygotowuje indywidualnie,
        łącząc różne metody fizjoterapeutyczne, by terapia była nie tylko
        skuteczna, ale też ciekawa i motywująca dla małego pacjenta.
      </p>
      <p>
        Wierzymy, że za każdym dzieckiem stoi ogromny potencjał – a naszym
        zadaniem jest pomóc mu go odkryć.{" "}
        <a href={CONTACT.bookingUrl}>
          Umów wizytę u Martyny lub Jakuba już dziś!
        </a>
      </p>
    </PageTemplate>
  );
}
