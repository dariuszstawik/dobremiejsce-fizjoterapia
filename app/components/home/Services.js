import Link from "next/link";
import {
  IconActivityHeartbeat,
  IconBabyCarriage,
  IconHandFinger,
  IconMessageCircle,
  IconPhone,
  IconPuzzle,
  IconRun,
  IconYoga,
} from "@tabler/icons-react";
import { CONTACT, OFFER_GROUPS } from "@/app/data/site";
import { ButtonLink, IconTile, Section, SectionHeading } from "@/app/components/ui";

// Ikony grup usług (nazwy jak w makiecie, Tabler Icons)
const ICONS = {
  "Fizjoterapia niemowląt i wcześniaków": IconBabyCarriage,
  "Diagnostyka rozwoju": IconActivityHeartbeat,
  "Fizjoterapia dzieci starszych": IconRun,
  "Integracja sensoryczna": IconPuzzle,
  "Mowa i karmienie": IconMessageCircle,
  Osteopatia: IconHandFinger,
  "Ruch i trening": IconYoga,
};

function ServiceCard({ icon, title, text, links }) {
  return (
    <div className="flex flex-col gap-2.5 border-t border-line-cream pt-7">
      <IconTile icon={icon} framed stroke={1.75} className="mb-1.5" />
      <h3 className="text-lg font-bold leading-[1.3] text-ink">{title}</h3>
      <p className="text-[15px] text-ink-body text-pretty">{text}</p>
      <ul className="mt-0.5 flex flex-col gap-0.5">
        {links.map((link) => (
          <li key={link.label}>
            <ServiceLink href={link.href}>{link.label}</ServiceLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ServiceLink({ href, children }) {
  const className =
    "flex min-h-7 items-center text-sm font-semibold text-link hover:text-link-hover hover:underline";
  const content = (
    <>
      {children}&nbsp;<span aria-hidden="true">→</span>
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <a href={href} className={className}>
      {content}
    </a>
  );
}

// „Specjaliści w jednym miejscu” – 7 grup usług + karta „Nie wiesz, od czego zacząć?”
// (siatka 4×2 na desktopie), przycisk „Sprawdź cennik”.
export default function Services() {
  return (
    <Section id="oferta" tone="cream" aria-labelledby="oferta-tytul">
      <SectionHeading
        id="oferta-tytul"
        eyebrow="Oferta"
        title="Specjaliści w jednym miejscu"
        className="mb-12"
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-x-9 gap-y-11">
        {OFFER_GROUPS.map((group) => (
          <ServiceCard
            key={group.name}
            icon={ICONS[group.name]}
            title={group.name}
            text={group.text}
            links={group.links}
          />
        ))}
        <ServiceCard
          icon={IconPhone}
          title="Nie wiesz, od czego zacząć?"
          text="Zadzwoń do rejestracji. Pomożemy dobrać specjalistę i termin pierwszej wizyty."
          links={[{ label: `Zadzwoń: ${CONTACT.phone}`, href: CONTACT.phoneHref }]}
        />
      </div>

      <div className="mt-[52px] flex justify-center">
        <ButtonLink href="/cennik" variant="secondary">
          Sprawdź cennik&nbsp;<span aria-hidden="true">→</span>
        </ButtonLink>
      </div>
    </Section>
  );
}
