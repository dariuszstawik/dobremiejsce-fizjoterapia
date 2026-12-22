import Link from "next/link";
import { IconPhone } from "@tabler/icons-react";
import { CONTACT } from "@/app/data/site";
import { FIRST_VISIT_STEPS, SAMPLE_PRICES } from "@/app/data/home";
import { ButtonLink, Card, Section, SectionHeading } from "@/app/components/ui";

// „Jak umówić pierwszą wizytę?” – 3 kroki + karta „Przykładowe ceny” (tło kremowe, id="ceny").
export default function FirstVisit() {
  return (
    <Section
      id="ceny"
      tone="cream"
      aria-labelledby="pierwsza-wizyta-tytul"
      containerClassName="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-start gap-[clamp(40px,6vw,88px)]"
    >
      <div className="flex flex-col gap-7">
        <SectionHeading
          id="pierwsza-wizyta-tytul"
          eyebrow="Pierwsza wizyta"
          title="Jak umówić pierwszą wizytę?"
          align="left"
        />

        <ol className="flex flex-col gap-6">
          {FIRST_VISIT_STEPS.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[44px_1fr] gap-4">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-brand bg-white text-[17px] font-bold text-accent"
              >
                {i + 1}
              </span>
              <div className="flex flex-col gap-1 pt-2">
                <h3 className="text-[17px] font-bold text-ink">{step.title}</h3>
                <p className="text-[15px] text-ink-body text-pretty">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href={CONTACT.bookingUrl} className="!px-6 !shadow-none">
            Umów wizytę online&nbsp;<span aria-hidden="true">→</span>
          </ButtonLink>
          <a
            href={CONTACT.phoneHref}
            className="flex min-h-11 items-center gap-1.5 whitespace-nowrap font-semibold text-ink hover:text-accent"
          >
            <IconPhone size={18} stroke={1.75} aria-hidden="true" className="text-brand" />
            {CONTACT.phone}
          </a>
        </div>
      </div>

      <Card elevated className="p-[clamp(24px,3vw,36px)]">
        <div className="mb-1.5 flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-bold text-ink">Przykładowe ceny</h3>
          <span className="text-[13px] text-ink-muted">cena od</span>
        </div>
        <dl className="flex flex-col">
          {SAMPLE_PRICES.map((p) => (
            <div
              key={p.name}
              className="flex items-baseline justify-between gap-4 border-b border-[#F3E6D6] py-[13px]"
            >
              <dt className="text-[15px] text-ink">
                {p.name}{" "}
                {p.time && <span className="text-[13px] text-ink-muted">{p.time}</span>}
              </dt>
              <dd className="whitespace-nowrap text-base font-bold text-ink">
                <span className="sr-only">od </span>
                {p.price}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[13px] text-ink-muted">
          Wizytę można odwołać lub przenieść najpóźniej 24 godziny przed terminem.
        </p>
        <Link
          href="/cennik"
          className="mt-2.5 inline-flex min-h-10 items-center text-[15px] font-semibold text-link hover:text-link-hover hover:underline"
        >
          Pełny cennik&nbsp;<span aria-hidden="true">→</span>
        </Link>
      </Card>
    </Section>
  );
}
