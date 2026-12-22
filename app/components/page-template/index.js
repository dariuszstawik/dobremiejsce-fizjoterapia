import Image from "next/image";
import Link from "next/link";
import Banner from "../banner";
import { CONTACT } from "@/app/data/site";
import { ButtonLink, Container, Eyebrow } from "@/app/components/ui";

// Wspólny szablon podstron: usługi (z Contentful i w kodzie), wpisy bloga i aktualności,
// zespół. Nagłówek jak na O nas (etykieta, H1, wstęp, „Umów wizytę”, duże zdjęcie),
// treść w kolumnie z typografią .prose-dm, na końcu usług baner „Umów wizytę”.
export default function PageTemplate({
  title,
  bannerTitle,
  lead,
  img,
  imgHeight,
  alt,
  bannerBody,
  children,
  isBlog,
  isNews,
  imgBottom,
  isTeamPage,
  hasNoBanner,
}) {
  const isPost = isBlog || isNews;
  const isService = !isPost && !isTeamPage;
  const showBooking = isService && !hasNoBanner;
  // wpisy bez zdjęcia w Contentful przekazują samo „https:”
  const hasImage = Boolean(img) && img !== "https:";

  const eyebrow = isNews
    ? "Aktualności"
    : isBlog
      ? "Blog: pytania rodziców"
      : isTeamPage
        ? "Dobre Miejsce – fizjoterapia dzieci"
        : "Oferta";

  return (
    <section className="bg-white">
      <Container className="pb-section pt-[clamp(32px,4.5vw,56px)]">
        {isPost && (
          <Link
            href={isNews ? "/aktualnosci" : "/blog"}
            className="mb-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-link hover:text-link-hover hover:underline"
          >
            <span aria-hidden="true">←</span>
            {isNews ? "Wszystkie aktualności" : "Wszystkie wpisy na blogu"}
          </Link>
        )}

        <header className="flex flex-col items-start">
          <Eyebrow>{eyebrow}</Eyebrow>
          {/* Usługi, blog i aktualności: szeroki tytuł i wstęp jak na starej stronie; /zespol – węższa kolumna */}
          <h1
            // szeroki tytuł: text-pretty (pełne linie jak na starej stronie, bez sieroty); text-balance dzieliłby go na dwie równe połowy
            className={`mt-2 text-h1-sub text-ink-heading ${isTeamPage ? "max-w-[24ch] text-balance" : "max-w-[1000px] text-pretty"}`}
          >
            {title}
          </h1>
          {lead && (
            <p
              className={`mt-[18px] leading-[1.6] text-ink-lead text-pretty ${
                isTeamPage
                  ? "max-w-[68ch] text-[clamp(17px,1.1vw,19px)]"
                  : "max-w-[960px] text-[clamp(18px,1.3vw,21px)]"
              }`}
            >
              {lead}
            </p>
          )}
          {showBooking && (
            <ButtonLink href={CONTACT.bookingUrl} className="mt-6 !px-6">
              Umów wizytę
            </ButtonLink>
          )}
        </header>

        {hasImage && (
          <div
            className="relative mt-[clamp(32px,3.5vw,44px)] h-[var(--h)] w-full overflow-hidden rounded-card bg-cream md:h-[var(--h-md)] lg:h-[var(--h-lg)]"
            style={{
              "--h": `${imgHeight ? imgHeight / 2 : 260}px`,
              "--h-md": `${imgHeight ?? 400}px`,
              "--h-lg": `${imgHeight ?? 480}px`,
            }}
          >
            <Image
              src={img}
              alt={alt ?? title ?? ""}
              fill
              priority
              sizes="(min-width: 1160px) 1112px, calc(100vw - 48px)"
              className={imgBottom ? "object-cover object-bottom" : "object-cover object-center"}
            />
          </div>
        )}

        {isTeamPage ? (
          <div className="mt-12">{children}</div>
        ) : (
          <div className="mx-auto mt-12 max-w-[760px]">
            <article className="prose-dm">{children}</article>
            {showBooking && <Banner bannerTitle={bannerTitle}>{bannerBody}</Banner>}
          </div>
        )}
      </Container>
    </section>
  );
}
