import Image from "next/image";
import Link from "next/link";
import { AGE_GROUPS } from "@/app/data/home";
import { Eyebrow, Pill, Section, SectionHeading, cx } from "@/app/components/ui";

// Link w tekście: podkreślenie odróżnia go od tekstu nie tylko kolorem (WCAG 1.4.1).
const INLINE_LINK =
  "font-medium text-link underline decoration-1 underline-offset-2 hover:text-link-hover";

// „W czym możemy pomóc?” – 4 grupy wiekowe: zdjęcie w organicznym kształcie,
// objawy i pigułki z linkami. Od 760px zdjęcie i tekst na przemian lewo/prawo.
export default function AgeGroups() {
  return (
    <Section id="pomoc" tone="white" aria-labelledby="pomoc-tytul">
      <SectionHeading
        id="pomoc-tytul"
        eyebrow="Dobre Miejsce w Katowicach"
        title="W czym możemy pomóc?"
        intro="Nie musisz wiedzieć, do jakiego specjalisty się zgłosić. Wybierz wiek dziecka i sprawdź, co może Cię niepokoić."
        className="mb-[clamp(40px,5vw,64px)]"
      />

      <div className="flex flex-col gap-[clamp(48px,6vw,80px)]">
        {AGE_GROUPS.map((group, i) => (
          <div
            key={group.title}
            className={cx(
              "flex flex-col items-center gap-[clamp(32px,6vw,88px)]",
              i % 2 ? "md2:flex-row-reverse" : "md2:flex-row",
            )}
          >
            <div className="mx-auto w-full max-w-[440px] md2:flex-[1_1_360px]">
              <Image
                src={group.img}
                alt={group.alt}
                width={group.width}
                height={group.height}
                // zdjęcia 3:2 w ramce 1,3:1 – wyświetlane ok. 1,15× szerzej niż ramka
                sizes="(min-width: 760px) 510px, calc((100vw - 48px) * 1.15)"
                className="aspect-[1.3] w-full object-cover"
                style={{ objectPosition: group.pos, borderRadius: group.radius }}
              />
            </div>

            <div className="flex w-full max-w-[500px] flex-col gap-3 md2:flex-[1_1_360px]">
              <Eyebrow>{group.age}</Eyebrow>
              <h3 className="text-[clamp(24px,2.4vw,30px)] font-bold leading-[1.2] text-ink">
                {group.title}
              </h3>
              <p className="text-base text-ink-body text-pretty">{group.text}</p>
              <ul className="mt-2.5 flex flex-wrap gap-2" aria-label={`Usługi: ${group.title}`}>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Pill href={link.href}>
                      {link.label} <span aria-hidden="true" className="text-[13px]">→</span>
                    </Pill>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <p className="mx-auto mt-16 max-w-[720px] rounded-card bg-cream px-6 py-4 text-center text-[15px] text-ink-body text-pretty">
        <b className="font-semibold text-ink">Przyjmujemy też dorosłych</b>:{" "}
        <Link href="/osteopata-dzieciecy" className={INLINE_LINK}>
          osteopatia
        </Link>
        ,{" "}
        <Link href="/neurologopeda-katowice" className={INLINE_LINK}>
          neurologopedia
        </Link>{" "}
        (m.in. porażenie nerwu twarzowego),{" "}
        <Link href="/trening-personalny-dla-kobiet-w-ciazy-i-po-porodzie" className={INLINE_LINK}>
          trening dla kobiet w ciąży i po porodzie
        </Link>
        .
      </p>
    </Section>
  );
}
