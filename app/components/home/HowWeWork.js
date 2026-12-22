import {
  IconActivity,
  IconHeartHandshake,
  IconMoodKid,
  IconUsersGroup,
} from "@tabler/icons-react";
import { HOW_WE_WORK } from "@/app/data/home";
import { IconTile, Section, SectionHeading } from "@/app/components/ui";

const ICONS = {
  specjalnosci: IconUsersGroup,
  noworodki: IconHeartHandshake,
  diagnostyka: IconActivity,
  zabawa: IconMoodKid,
};

// „Jak pracujemy” – 4 karty z dużymi ikonami (cienka kreska, jak ti-300 w makiecie).
export default function HowWeWork() {
  return (
    <Section tone="white" aria-labelledby="jak-pracujemy-tytul">
      <SectionHeading
        id="jak-pracujemy-tytul"
        eyebrow="Nasze podejście"
        title="Jak pracujemy"
        className="mb-12"
      />

      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-x-7 gap-y-9">
        {HOW_WE_WORK.map((item) => (
          <li key={item.key} className="flex flex-col gap-3">
            <IconTile
              icon={ICONS[item.key]}
              size="lg"
              framed
              stroke={1}
              iconClassName="h-[clamp(48px,4.4vw,64px)] w-[clamp(48px,4.4vw,64px)]"
              className="mb-2"
            />
            <h3 className="text-lg font-bold leading-[1.3] text-ink">{item.title}</h3>
            <p className="text-[15px] text-ink-body text-pretty">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
