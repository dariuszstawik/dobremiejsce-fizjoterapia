import Hero from "./components/home/Hero";
import AgeGroups from "./components/home/AgeGroups";
import Services from "./components/home/Services";
import HowWeWork from "./components/home/HowWeWork";
import TeamTeaser from "./components/home/TeamTeaser";
import Reviews from "./components/home/Reviews";
import FirstVisit from "./components/home/FirstVisit";
import FaqAndBlog from "./components/home/FaqAndBlog";
import ContactStrip from "./components/home/ContactStrip";
import { client } from "@/lib/contentful/client";

async function getContentfulContent() {
  const resBlog = await client.getEntries({
    content_type: "blogPost",
  });

  const resNews = await client.getEntries({
    content_type: "news",
  });

  return { blogPosts: resBlog.items, newsPosts: resNews.items };
}

// Strona główna wg makiety design-ref/strona-glowna-v6.dc.html
export default async function Home() {
  // newsPosts nie są w nowej wersji strony głównej używane (zapytanie bez zmian – zob. PLAN.md)
  const { blogPosts } = await getContentfulContent();

  return (
    <>
      <Hero />
      <AgeGroups />
      <Services />
      <HowWeWork />
      <TeamTeaser />
      <Reviews />
      <FirstVisit />
      <FaqAndBlog blogPosts={blogPosts} />
      <ContactStrip />
    </>
  );
}
