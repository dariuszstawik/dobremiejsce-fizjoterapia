import Link from "next/link";
import BlogCard from "../blog-card";
import { Section } from "../ui";

// „Przeczytaj też” pod wpisem: kilka innych wpisów w kartach jak na liście /blog.
export default function RelatedPosts({ posts, basePath = "/blog", title = "Przeczytaj też" }) {
  if (!posts?.length) return null;

  return (
    <Section tone="cream" aria-labelledby="przeczytaj-tez-tytul">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 id="przeczytaj-tez-tytul" className="text-h2-sm text-ink">
          {title}
        </h2>
        <Link
          href={basePath}
          className="inline-flex min-h-11 items-center text-[15px] font-semibold text-link hover:text-link-hover hover:underline"
        >
          Wszystkie wpisy&nbsp;<span aria-hidden="true">→</span>
        </Link>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-x-7 gap-y-8">
        {posts.map((post) => (
          <li key={post.sys?.id ?? post.fields.slug}>
            <BlogCard
              title={post.fields.title}
              lead={post.fields.lead}
              img={post.fields.image}
              href={`${basePath}/${post.fields.slug}`}
              headingLevel={3}
              tone="white"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
