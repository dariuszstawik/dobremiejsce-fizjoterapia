import { client } from "@/lib/contentful/client";
import BlogList from "../components/blog-list";
import { Container, Eyebrow } from "../components/ui";

export const metadata = {
  title: "Aktualności | Dobre Miejsce",
  description:
    "Aktualności z życia gabinetu Dobre Miejsce - fizjoterapia dzieci",
  openGraph: {
    title: "Aktualności | Dobre Miejsce",
    description:
      "Aktualności z życia gabinetu Dobre Miejsce - fizjoterapia dzieci",
    url: "https://dobremiejsce-fizjoterapia.pl/aktualnosci",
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
    content_type: "news",
  });

  return res.items;
}

export default async function Aktualnosci() {
  const newsPosts = await getContentfulContent();

  return (
    <section className="bg-white">
      <Container className="pb-section pt-[clamp(32px,4.5vw,56px)]">
        <header className="mb-[clamp(40px,5vw,56px)] flex flex-col items-start">
          <Eyebrow>Dobre Miejsce w Katowicach</Eyebrow>
          <h1 className="mt-2 text-h1-sub text-ink-heading">Aktualności</h1>
          <p className="mt-[18px] max-w-[68ch] text-[clamp(17px,1.1vw,19px)] leading-[1.6] text-ink-lead text-pretty">
            Bieżące informacje z życia gabinetu Dobre Miejsce w Katowicach.
          </p>
        </header>

        {newsPosts?.length ? (
          <BlogList blogPosts={newsPosts} amount={9} isNews />
        ) : (
          <p className="text-ink-body">Obecnie nie ma nowych aktualności.</p>
        )}
      </Container>
    </section>
  );
}
