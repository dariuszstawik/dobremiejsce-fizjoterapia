import { IconPhone } from "@tabler/icons-react";
import SpecialistProfile from "../components/specialist-profile";
import { ButtonLink } from "../components/ui";
import { CONTACT } from "../data/site";

export const metadata = {
  title: "Sabina Szober - neurologopeda Katowice | Dobre Miejsce",
  description:
    "Sabina Szober - neurologopeda Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Sabina Szober - neurologopeda Katowice | Dobre Miejsce",
    description:
      "Sabina Szober - neurologopeda Katowice - profil zawodowy, kwalifikacje, dane kontaktowe",
    url: "https://dobremiejsce-fizjoterapia.pl/sabina-szober",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/sabina-szober1.webp",
        width: 323,
        height: 323,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

export default function SabinaSzober() {
  return (
    <SpecialistProfile
      name="Sabina Szober"
      role="Neurologopeda Katowice"
      photo="/sabina-szober1.webp"
      booking={
        <div className="mt-6 w-full rounded-card bg-cream p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-4">
            <h2 className="text-lg font-bold text-ink">Umów wizytę</h2>
            <a
              href="https://logmedporadnie.pl/kontakt/"
              rel="noopener noreferrer"
              className="ml-auto"
            >
              {/* logo partnera z zewnętrznego serwera – jak na starej stronie */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://logmedporadnie.pl/wp-content/themes/logmed/img/logo.png"
                alt="Logo Logmed"
                className="h-8 w-auto object-contain lg:h-10"
              />
            </a>
          </div>
          <p className="text-[15px] text-ink-body text-pretty">
            Rejestracja na konsultacje i terapię u Sabiny Szober odbywa się{" "}
            <strong className="font-semibold text-ink">telefonicznie</strong>{" "}
            lub{" "}
            <strong className="font-semibold text-ink">
              online przez platformę Booksy
            </strong>
            . Wybierz dogodną dla siebie formę zapisu:
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <ButtonLink href="tel:+48607230876">
              <IconPhone size={20} stroke={1.75} aria-hidden="true" />
              607 230 876
            </ButtonLink>
            <ButtonLink href={CONTACT.bookingUrl} variant="secondary">
              Zarezerwuj przez Booksy
            </ButtonLink>
          </div>
        </div>
      }
      intro="Neurologopeda z wieloletnim doświadczeniem w zakresie prowadzenia terapii neurologopedycznych w oddziale klinicznym neurologii, laryngologii, oddziałach intensywnej terapii, w tym intensywnej terapii pediatrycznej, neonatologicznej oraz poradni logopedycznej i neurologopedycznej."
    >
      <p>
        Nauczyciel akademicki w zakresie neurologopedii. Autorka pozycji
        logopedycznych – książki, artykuły.
      </p>
      <p>
        <strong>
          Zakres konsultacji diagnostycznych oraz działań terapeutycznych:
        </strong>
      </p>
      <ul>
        <li>
          neonatologiczna interwencja logopedyczna i neurologopedyczna, w tym
          neurologopedyczne doradztwo laktacyjne oraz konsultacje przedporodowe
          w kierunku przygotowania do karmienia drogą naturalną nowonarodzonego
          dziecka
        </li>
        <li>
          neonatologiczna interwencja logopedyczna i neurologopedyczna –
          wcześniaki
        </li>
        <li>
          diagnoza i terapia zaburzeń komunikacji w przebiegu chorób
          genetycznych u dzieci i dorosłych, w tym pacjenci z wadami
          dysmorficznymi
        </li>
        <li>diagnoza i terapia w przebiegu rozszczepów podniebienia</li>
        <li>standardowe działania logopedyczne (wady wymowy, jąkanie i inne)</li>
        <li>diagnoza i terapia opóźnienia rozwoju mowy</li>
        <li>diagnoza i terapia dzieci w przebiegu zaburzeń neurorozwojowych</li>
        <li>diagnoza i terapia dzieci w przebiegu spectrum autyzmu</li>
        <li>
          rehabilitacja neurologopedyczna w przebiegu porażeń nerwu twarzowego
        </li>
        <li>
          rehabilitacja neurologopedyczna pacjentów po rekonstrukcjach
          w obrębie strefy orofacjalnej, w tym języka
        </li>
        <li>
          diagnoza i terapia w przebiegu uszkodzeń neurologicznych (udary,
          urazy mózgowe, powikłania pooperacyjne OUN) u dzieci i dorosłych –
          afazje, dyzartrie
        </li>
        <li>diagnoza i terapia w przebiegu chorób neurodegeneracyjnych mózgu</li>
        <li>
          wspomaganie funkcjonowania osób w przebiegu chorób wieku podeszłego
          (otępienia, Alzhaimer)
        </li>
        <li>
          diagnoza i terapia w przebiegu zaburzeń laryngologicznych oraz
          foniatrycznych (w tym w przebiegu uszkodzenia nerwu krtaniowego,
          porażeń więzadeł głosowych) neurologicznych (udary, urazy mózgowe,
          powikłania pooperacyjne OUN) u dzieci i dorosłych – afazje, dyzartrie
        </li>
        <li>poprawa wymowy młodzieży i dorosłych – przygotowanie zawodowe.</li>
      </ul>
    </SpecialistProfile>
  );
}
