import { IconMapPin, IconPhone } from "@tabler/icons-react";
import { CONTACT } from "@/app/data/site";
import { ButtonLink, Card, Container } from "@/app/components/ui";

// Pasek kontaktowy na końcu strony głównej (id="kontakt", tło kremowe):
// adres, telefon, „Umów wizytę” i „Jak dojechać”.
export default function ContactStrip() {
  return (
    <section id="kontakt" aria-label="Kontakt" className="bg-cream">
      <Container className="py-[clamp(56px,6vw,80px)]">
        <Card
          elevated
          className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 px-[clamp(24px,3vw,40px)] py-[clamp(24px,3vw,32px)]"
        >
          <div className="flex flex-wrap gap-x-10 gap-y-4 text-[15px]">
            <p className="flex items-start gap-3">
              <IconMapPin size={22} stroke={1.75} aria-hidden="true" className="flex-none text-brand" />
              <span className="flex flex-col leading-[1.45]">
                <span className="font-semibold">ul. Jankego 48/1</span>
                <span className="text-ink-muted">40-612 Katowice</span>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <IconPhone size={22} stroke={1.75} aria-hidden="true" className="flex-none text-brand" />
              <span className="flex flex-col leading-[1.45]">
                <a href={CONTACT.phoneHref} className="font-semibold text-ink hover:text-accent">
                  {CONTACT.phone}
                </a>
                <span className="text-ink-muted">rejestracja</span>
              </span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <ButtonLink href={CONTACT.bookingUrl} className="!px-6 !shadow-none">
              Umów wizytę
            </ButtonLink>
            <ButtonLink href={CONTACT.mapsUrl} variant="secondary" className="!px-6">
              Jak dojechać&nbsp;<span aria-hidden="true">→</span>
            </ButtonLink>
          </div>
        </Card>
      </Container>
    </section>
  );
}
