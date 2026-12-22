import { IconHeartHandshake, IconPhone } from "@tabler/icons-react";
import { CONTACT } from "@/app/data/site";
import { ButtonLink, IconTile } from "@/app/components/ui";

// Baner „Umów wizytę” na końcu podstron usług (PageTemplate).
// Tytuł i treść z Contentful (bannerTitle / bannerBody) albo wpisane w podstronie.
export default function Banner({ bannerTitle, children }) {
  return (
    <aside
      aria-label={bannerTitle || "Umów wizytę"}
      className="mt-14 flex flex-col gap-6 rounded-card bg-cream p-[clamp(24px,3.5vw,40px)] sm:flex-row sm:items-start"
    >
      <IconTile icon={IconHeartHandshake} framed stroke={1.5} />
      <div className="flex flex-col gap-3">
        {bannerTitle && (
          <h2 className="text-[clamp(22px,2.2vw,26px)] font-bold leading-[1.25] text-ink">
            {bannerTitle}
          </h2>
        )}
        {children && (
          <div className="text-base text-ink-body text-pretty [&_p:last-child]:mb-0 [&_p]:mb-2">
            {children}
          </div>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href={CONTACT.bookingUrl}>Umów wizytę</ButtonLink>
          <a
            href={CONTACT.phoneHref}
            className="flex min-h-11 items-center gap-1.5 whitespace-nowrap font-semibold text-ink hover:text-accent"
          >
            <IconPhone size={18} stroke={1.75} aria-hidden="true" className="text-brand" />
            {CONTACT.phone}
          </a>
        </div>
      </div>
    </aside>
  );
}
