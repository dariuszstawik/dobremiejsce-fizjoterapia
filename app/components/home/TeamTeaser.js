import Image from "next/image";
import Link from "next/link";
import { IconUser } from "@tabler/icons-react";
import { FOUNDERS, TEAM_SIZE } from "@/app/data/home";
import { ButtonLink, Card, Section, SectionHeading } from "@/app/components/ui";

const OTHERS = TEAM_SIZE - FOUNDERS.length;
const DEFAULT_OTHERS_TEXT =
  "fizjoterapeutki, neurologopedki, logopedka, osteopaci, terapeuta SI i trenerka.";

// „Poznaj nasz zespół” – karty założycielek i pasek „+14 kolejnych specjalistów”.
// Używana na stronie głównej i na O nas (inne nagłówki, notki założycielek i lista specjalistów).
export default function TeamTeaser({
  eyebrow = "Zespół",
  title = "Poznaj nasz zespół",
  founders = FOUNDERS,
  othersText = DEFAULT_OTHERS_TEXT,
  intro = `Dobre Miejsce założyły fizjoterapeutki dziecięce Kamila Włodarczyk i Martyna Cesarczyk. Dziś tworzy je ${TEAM_SIZE} specjalistów, którzy wspólnie dbają o rozwój Twojego dziecka.`,
}) {
  return (
    <Section id="zespol" tone="cream" aria-labelledby="zespol-tytul">
      <SectionHeading
        id="zespol-tytul"
        eyebrow={eyebrow}
        title={title}
        intro={intro}
        className="mb-11"
        introClassName="max-w-[640px]"
      />

      <ul className="mx-auto grid max-w-[940px] grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-7">
        {founders.map((f) => (
          <li key={f.name}>
            <Card className="flex h-full flex-col items-center gap-2.5 px-9 pb-9 pt-10 text-center">
              <Image
                src={f.img}
                alt=""
                width={868}
                height={1300}
                sizes="150px"
                className="mb-2.5 h-[150px] w-[150px] rounded-full object-cover object-[50%_15%] shadow-[0_0_0_6px_#FFF4E8]"
              />
              <h3 className="text-[21px] font-semibold text-ink">{f.name}</h3>
              <p className="text-[15px] text-link">{f.role}</p>
              <p className="mb-3 mt-1 text-sm text-ink-body text-pretty">{f.bio}</p>
              <Link
                href={f.href}
                className="mt-auto inline-flex min-h-[38px] items-center gap-2 rounded-full bg-accent px-4 text-sm text-white transition-colors hover:bg-accent-hover hover:text-white"
              >
                {f.cta}&nbsp;<span aria-hidden="true">→</span>
              </Link>
            </Card>
          </li>
        ))}
      </ul>

      <Card className="mx-auto mt-[clamp(28px,4vw,44px)] flex max-w-[940px] flex-wrap items-center justify-center gap-x-7 gap-y-5 px-7 py-[22px]">
        <div aria-hidden="true" className="flex items-center pl-2.5">
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              className="-ml-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-blush text-[#FFB27A] shadow-[0_0_0_3px_#fff]"
            >
              <IconUser size={20} stroke={1.75} />
            </span>
          ))}
          <span className="-ml-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-sm font-bold text-white shadow-[0_0_0_3px_#fff]">
            +{OTHERS}
          </span>
        </div>
        <p className="max-w-[380px] text-[15px] text-ink-body text-pretty">
          <strong className="font-semibold text-ink">{OTHERS} kolejnych specjalistów:</strong>{" "}
          {othersText}
        </p>
        <ButtonLink href="/zespol" variant="secondary">
          Poznaj cały zespół&nbsp;<span aria-hidden="true">→</span>
        </ButtonLink>
      </Card>
    </Section>
  );
}
