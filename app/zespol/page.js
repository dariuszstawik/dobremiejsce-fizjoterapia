import Image from "next/image";
import Link from "next/link";
import { IconPhone } from "@tabler/icons-react";
import PageTemplate from "../components/page-template";
import { ButtonLink } from "../components/ui";
import { CONTACT } from "../data/site";
import { TEAM } from "../data/team";

export const metadata = {
  title: "Nasz zespół | Dobre Miejsce",
  description:
    "Zespół Dobrego Miejsca w Katowicach: fizjoterapeutki i fizjoterapeuci dziecięcy, osteopaci, neurologopedki, logopedka, terapeuta SI, psycholog i trenerka personalna.",
  openGraph: {
    title: "Nasz zespół | Dobre Miejsce",
    description:
      "Zespół Dobrego Miejsca w Katowicach: fizjoterapeutki i fizjoterapeuci dziecięcy, osteopaci, neurologopedki, logopedka, terapeuta SI, psycholog i trenerka personalna.",
    url: "https://dobremiejsce-fizjoterapia.pl/zespol",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
  },
};

// Karta specjalisty: zdjęcie, imię i nazwisko (link na całą kartę), rola.
function SpecialistCard({ name, role, photo, href }) {
  return (
    <article className="group relative flex h-full flex-col items-center rounded-card bg-cream px-3 pb-6 pt-6 text-center sm:px-5 sm:pb-7 sm:pt-8 transition-colors duration-200 hover:bg-blush">
      <div className="relative mb-4 h-[104px] w-[104px] overflow-hidden sm:mb-5 sm:h-[148px] sm:w-[148px] rounded-full shadow-[0_0_0_6px_#fff]">
        <Image src={photo} alt="" fill sizes="(min-width: 640px) 148px, 104px" className="object-cover object-top" />
      </div>
      <h2 className="text-base font-semibold leading-snug sm:text-lg text-ink group-hover:text-link-hover">
        <Link href={href} className="after:absolute after:inset-0 after:rounded-card after:content-['']">
          {name}
        </Link>
      </h2>
      <p className="mt-1.5 text-[13px] text-link sm:text-sm text-balance">{role}</p>
    </article>
  );
}

export default function Zespol() {
  return (
    <PageTemplate
      isTeamPage
      title="Nasz zespół"
      lead="W Dobrym Miejscu pracują fizjoterapeuci dziecięcy, osteopaci, neurologopedki, logopedka, terapeuta integracji sensorycznej, psycholog i trenerka personalna. Każda osoba zajmuje się innym obszarem pracy z dziećmi, a w razie potrzeby konsultujemy się ze sobą."
    >
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
        {TEAM.map((person) => (
          <li key={person.href}>
            <SpecialistCard {...person} />
          </li>
        ))}
      </ul>

      <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <ButtonLink href={CONTACT.bookingUrl} size="lg">
          Umów wizytę
        </ButtonLink>
        <a
          href={CONTACT.phoneHref}
          className="flex min-h-11 items-center gap-1.5 whitespace-nowrap font-semibold text-ink hover:text-accent"
        >
          <IconPhone size={18} stroke={1.75} aria-hidden="true" className="text-brand" />
          {CONTACT.phone}
        </a>
      </div>
    </PageTemplate>
  );
}
