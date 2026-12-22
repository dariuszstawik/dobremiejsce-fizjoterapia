import { client } from "@/lib/contentful/client";
import BlogList from "../components/blog-list";
import { Container, Eyebrow } from "../components/ui";

export const metadata = {
  title: "Blog Dobre Miejsce – pytania rodziców, porady specjalistów",
  description:
    "Fizjoterapeuci z Katowic odpowiadają na pytania rodziców: wcześniaki, napięcie mięśniowe, SI, wady postawy. Porady i wiedza.",
  openGraph: {
    title: "Blog Dobre Miejsce – pytania rodziców, porady specjalistów",
    description:
      "Fizjoterapeuci z Katowic odpowiadają na pytania rodziców: wcześniaki, napięcie mięśniowe, SI, wady postawy. Porady i wiedza.",
    url: "https://dobremiejsce-fizjoterapia.pl/blog",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/dobremiejsce009.jpg",
        width: 1200,
        height: 800,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

async function getContentfulContent() {
  const res = await client.getEntries({
    content_type: "blogPost",
  });

  return res.items;
}

export default async function Blog() {
  const blogPosts = await getContentfulContent();

  return (
    <section className="bg-white">
      <Container className="pb-section pt-[clamp(32px,4.5vw,56px)]">
        <header className="mb-[clamp(40px,5vw,56px)] flex flex-col items-start">
          <Eyebrow>Blog</Eyebrow>
          <h1 className="mt-2 text-h1-sub text-ink-heading">Blog: pytania rodziców</h1>
          <p className="mt-[18px] max-w-[68ch] text-[clamp(17px,1.1vw,19px)] leading-[1.6] text-ink-lead text-pretty">
            Specjaliści Dobrego Miejsca odpowiadają na pytania rodziców dotyczące wcześniaków,
            napięcia mięśniowego, integracji sensorycznej, wad postawy, mowy i karmienia.
          </p>
        </header>

        {blogPosts?.length ? (
          <BlogList blogPosts={blogPosts} amount={9} />
        ) : (
          <p className="text-ink-body">Wkrótce pojawią się tu pierwsze wpisy.</p>
        )}
      </Container>
    </section>
  );
}
