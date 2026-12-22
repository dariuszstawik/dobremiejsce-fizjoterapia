import Image from "next/image";
import Link from "next/link";
import { FAQ, FEATURED_BLOG_SLUGS } from "@/app/data/home";
import { Section, SectionHeading } from "@/app/components/ui";
import FaqAccordion from "./FaqAccordion";

const BLOG_COUNT = 3;

// Wybór wpisów: najpierw te z FEATURED_BLOG_SLUGS, brakujące uzupełniamy najnowszymi.
function pickPosts(blogPosts = []) {
  const bySlug = new Map(blogPosts.map((p) => [p.fields.slug, p]));
  const featured = FEATURED_BLOG_SLUGS.map((s) => bySlug.get(s)).filter(Boolean);
  const rest = [...blogPosts]
    .filter((p) => !featured.includes(p))
    .sort((a, b) => new Date(b.sys.createdAt) - new Date(a.sys.createdAt));
  return [...featured, ...rest].slice(0, BLOG_COUNT);
}

// „Najczęściej zadawane pytania” (lewa kolumna) + 3 wpisy z bloga (prawa), id="pytania".
export default function FaqAndBlog({ blogPosts }) {
  const posts = pickPosts(blogPosts);

  return (
    <Section
      id="pytania"
      tone="white"
      containerClassName="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-start gap-[clamp(40px,6vw,72px)]"
    >
      <div className="flex flex-col gap-6">
        <SectionHeading
          eyebrow="Dla rodziców"
          title="Najczęściej zadawane pytania"
          size="sm"
          align="left"
        />
        <FaqAccordion items={FAQ} />
      </div>

      <div className="flex flex-col gap-6">
        <SectionHeading
          eyebrow="Z aktualności i bloga"
          title="Informacje i porady dla rodziców"
          size="sm"
          align="left"
        />
        <ul className="flex flex-col gap-4">
          {posts.map((post) => {
            const img = post.fields.image?.fields?.file?.url;
            return (
              <li key={post.sys.id}>
                <Link
                  href={`/blog/${post.fields.slug}`}
                  className="group grid grid-cols-[110px_1fr] items-center gap-4 overflow-hidden rounded-card bg-cream text-ink transition-colors hover:bg-blush hover:text-link-hover sm:grid-cols-[150px_1fr] sm:gap-5"
                >
                  {img ? (
                    <Image
                      src={`https:${img}`}
                      alt=""
                      width={300}
                      height={232}
                      sizes="150px"
                      className="h-[116px] w-full object-cover"
                    />
                  ) : (
                    <span className="h-[116px] w-full bg-blush" aria-hidden="true" />
                  )}
                  <span className="flex flex-col gap-1.5 py-3 pr-4">
                    <span className="text-[15px] font-semibold leading-[1.4]">
                      {post.fields.title}
                    </span>
                    <span className="text-[13px] text-link">
                      dowiedz się więcej&nbsp;<span aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/blog"
          className="inline-flex min-h-[38px] items-center self-start rounded-full bg-accent px-4 text-sm text-white transition-colors hover:bg-accent-hover hover:text-white"
        >
          przejdź do bloga&nbsp;<span aria-hidden="true">→</span>
        </Link>
      </div>
    </Section>
  );
}
