import { Section, SectionHeading } from "@/app/components/ui";

// „Opinie klientów” – nagłówek z makiety + widżet opinii Google (Elfsight).
// Skrypt platformy Elfsight ładuje app/layout.js – tu tylko kontener widżetu
// (podwójne ładowanie skryptu powodowało błąd „Application … is already registered”).
export default function Reviews() {
  return (
    <Section tone="white" aria-labelledby="opinie-tytul">
      <SectionHeading
        id="opinie-tytul"
        eyebrow="Dobre Miejsce w Katowicach"
        title="Opinie klientów"
        className="mb-11"
      />
      <div
        className="elfsight-app-09f8947f-4893-4371-af58-0d0a25bb0561 min-h-[200px]"
        data-elfsight-app-lazy
      />
    </Section>
  );
}
