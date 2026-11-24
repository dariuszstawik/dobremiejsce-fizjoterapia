import Image from "next/image";
import Link from "next/link";

// Karta wpisu (blog / aktualności): zdjęcie, tytuł, wstęp, „Czytaj dalej”.
// Cała karta jest klikalna (link na tytule rozciągnięty na kartę – after:absolute).
// tone="white" – na kremowym tle sekcji (np. „Przeczytaj też”)
export default function BlogCard({ title, lead, img, href, headingLevel = 2, tone = "cream" }) {
  const imgUrl = img?.fields?.file?.url ? `https:${img.fields.file.url}` : null;
  const Heading = `h${headingLevel}`;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-card transition-colors duration-200 hover:bg-blush ${tone === "white" ? "bg-white" : "bg-cream"}`}
    >
      {imgUrl ? (
        <Image
          src={imgUrl}
          alt=""
          width={720}
          height={450}
          sizes="(min-width: 1160px) 360px, (min-width: 760px) 50vw, 100vw"
          className="aspect-[16/10] w-full object-cover"
        />
      ) : (
        <span aria-hidden="true" className="block aspect-[16/10] w-full bg-blush" />
      )}
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <Heading className="text-lg font-bold leading-[1.35] text-ink group-hover:text-link-hover">
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {title}
          </Link>
        </Heading>
        {lead && <p className="line-clamp-3 text-[15px] text-ink-body">{lead}</p>}
        <span aria-hidden="true" className="mt-auto pt-2 text-sm font-semibold text-link">
          Czytaj dalej&nbsp;→
        </span>
      </div>
    </article>
  );
}
