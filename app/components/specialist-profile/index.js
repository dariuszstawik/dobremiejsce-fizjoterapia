import Image from "next/image";
import Link from "next/link";
import { IconMail, IconPhone } from "@tabler/icons-react";
import { ButtonLink, Container, Eyebrow } from "@/app/components/ui";
import { CONTACT } from "@/app/data/site";

// Profil specjalisty (strony zespołu, np. /kamila-wlodarczyk).
// Nagłówek: zdjęcie, imię i nazwisko z rolą (H1), e-mail, „Umów wizytę”.
// Treść: wstęp (pierwszy akapit), dalsze akapity (children, typografia .prose-dm)
// i lista kwalifikacji w kremowej karcie.
// booking – własna ramka rejestracji zamiast przycisku „Umów wizytę” (np. inny telefon).
export default function SpecialistProfile({
  name,
  role,
  photo,
  email,
  phone,
  booking,
  intro,
  children,
  qualifications,
  qualificationsTitle = "Kwalifikacje",
}) {
  return (
    <section className="bg-white">
      <Container className="pb-section pt-[clamp(32px,4.5vw,56px)]">
        <div className="mx-auto max-w-[800px]">
          <Link
            href="/zespol"
            className="mb-8 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-link hover:text-link-hover hover:underline"
          >
            <span aria-hidden="true">←</span>
            Cały zespół
          </Link>

          <header className="grid items-center gap-x-[clamp(32px,5vw,56px)] gap-y-8 md2:grid-cols-[auto_1fr]">
            <div className="relative h-[180px] w-[180px] overflow-hidden rounded-full bg-cream shadow-[0_0_0_8px_#FFF4E8] md2:h-[220px] md2:w-[220px]">
              <Image
                src={photo}
                alt={name}
                fill
                priority
                sizes="220px"
                className="object-cover object-top"
              />
            </div>

            <div className="flex flex-col items-start">
              <Eyebrow>Nasz zespół</Eyebrow>
              <h1 className="mt-2 text-h1-sub text-ink-heading text-balance">
                {name}
                {role && (
                  <span className="mt-2 block text-[clamp(19px,1.6vw,22px)] font-medium leading-snug tracking-normal text-link">
                    {role}
                  </span>
                )}
              </h1>

              {(email || phone) && (
                <ul className="mt-5 flex flex-col gap-1">
                  {email && (
                    <li>
                      <a
                        href={`mailto:${email}`}
                        className="flex min-h-11 items-center gap-2 break-all font-medium text-ink hover:text-accent"
                      >
                        <IconMail
                          size={20}
                          stroke={1.75}
                          aria-hidden="true"
                          className="flex-none text-brand"
                        />
                        {email}
                      </a>
                    </li>
                  )}
                  {phone && (
                    <li>
                      <a
                        href={`tel:+48${phone.replace(/\D/g, "")}`}
                        className="flex min-h-11 items-center gap-2 font-medium text-ink hover:text-accent"
                      >
                        <IconPhone
                          size={20}
                          stroke={1.75}
                          aria-hidden="true"
                          className="flex-none text-brand"
                        />
                        {phone}
                      </a>
                    </li>
                  )}
                </ul>
              )}

              {booking ?? (
                <ButtonLink href={CONTACT.bookingUrl} className="mt-6 !px-6">
                  Umów wizytę
                </ButtonLink>
              )}
            </div>
          </header>

          <div className="mt-[clamp(40px,5vw,64px)]">
            {intro && (
              <p className="mb-6 text-[clamp(17px,1.1vw,19px)] font-medium leading-[1.6] text-ink-lead text-pretty [&_a:hover]:text-link-hover [&_a]:font-semibold [&_a]:text-link [&_a]:underline [&_a]:decoration-underline [&_a]:decoration-2 [&_a]:underline-offset-[3px]">
                {intro}
              </p>
            )}

            {children && <div className="prose-dm">{children}</div>}

            {qualifications?.length > 0 && (
              <div className="mt-10 rounded-card bg-cream p-[clamp(24px,3.5vw,40px)]">
                <h2 className="mb-5 text-[clamp(22px,2.2vw,26px)] font-bold leading-[1.25] text-ink">
                  {qualificationsTitle}
                </h2>
                <div className="prose-dm">
                  <ul>
                    {qualifications.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
