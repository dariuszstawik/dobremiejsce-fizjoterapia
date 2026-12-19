import Image from "next/image";
import { IconPhone } from "@tabler/icons-react";
import { ButtonLink, Container } from "../components/ui";
import { CONTACT } from "../data/site";

// Podgląd strony trybu serwisowego. Właściwy tryb serwisowy (status 503)
// zwraca middleware.js, gdy MAINTENANCE_MODE=true – ten sam tekst i wygląd.
export const metadata = {
  title: "Przerwa techniczna | Dobre Miejsce",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MaintenancePage() {
  return (
    <section className="bg-cream">
      <Container className="flex min-h-[60vh] items-center justify-center py-section">
        <div className="w-full max-w-md rounded-card bg-white p-10 text-center shadow-card">
          <Image src="/logo-dm-znak.svg" alt="Dobre Miejsce" width={72} height={72} className="mx-auto" />
          <h1 className="mt-6 text-h2 text-ink-heading">Przerwa techniczna</h1>
          <p className="mt-3 text-lg text-ink-body">Strona wróci za chwilę.</p>
          <a
            href="tel:+48577611464"
            className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-lg font-semibold text-ink hover:text-accent"
          >
            <IconPhone size={20} stroke={1.75} aria-hidden="true" className="text-brand" />
            Tel. 577 611 464
          </a>
          <div className="mt-5">
            <ButtonLink href={CONTACT.bookingUrl}>Umów wizytę online</ButtonLink>
          </div>
          <div aria-hidden="true" className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-blush">
            <div className="mx-auto h-full w-2/3 rounded-full bg-apricot" />
          </div>
        </div>
      </Container>
    </section>
  );
}
