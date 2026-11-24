import Image from "next/image";
import Hero from "./components/home/Hero";
import AgeGroups from "./components/home/AgeGroups";
import Services from "./components/home/Services";
import TeamSectionHomepage from "./components/team-section-homepage";
import SectionTitle from "./components/section-title";
import FeaturesHomepage from "./components/features-homepage";
import Button from "./components/Button";
import BlogCard from "./components/blog-card";
import Link from "next/link";
import { client } from "@/lib/contentful/client";
import BlogList from "./components/blog-list";
import SimplePopup from "./components/simple-popup";

async function getContentfulContent() {
  const resBlog = await client.getEntries({
    content_type: "blogPost",
  });

  const resNews = await client.getEntries({
    content_type: "news",
  });

  return { blogPosts: resBlog.items, newsPosts: resNews.items };
}

export default async function Home() {
  const contentfulContent = await getContentfulContent();
  const blogPosts = contentfulContent.blogPosts;
  const newsPosts = contentfulContent.newsPosts;
  // const blogPosts = await getContentfulContent();

  return (
    <>

      <Hero />

      <AgeGroups />
      <Services />
      <TeamSectionHomepage />
      <SectionTitle title="Dlaczego my?" />
      <FeaturesHomepage />
      <SectionTitle title="Opinie klientów" />

      <script
        src="https://static.elfsight.com/platform/platform.js"
        async
      ></script>
      <div
        className="elfsight-app-09f8947f-4893-4371-af58-0d0a25bb0561"
        data-elfsight-app-lazy
      ></div>
      <div className="container mt-24 mb-48 px-4 mx-auto max-w-[90%] flex flex-col lg:flex-row gap-16">
        <div className="max-w-[100%] lg:max-w-[50%] mx-auto flex flex-col gap-10">
          <div>
            <SectionTitle title="Aktualności" isAlignedLeft />
            <div className="w-full flex flex-wrap gap-16 justify-center items-center ">
              {blogPosts && (
                <BlogList
                  blogPosts={newsPosts}
                  isOnHomepage
                  isNews
                  amount={1}
                />
              )}
            </div>
          </div>
          <Button title="przejdź do aktualności" href="/aktualnosci"></Button>
        </div>
        <div className="max-w-[100%] lg:max-w-[50%] mx-auto flex flex-col gap-10">
          <div>
            <SectionTitle
              title="Blog: pytania rodziców"
              isAlignedLeft
              subtitle="Fizjoterapia dzieci"
            />
            <div className="w-full flex flex-wrap gap-16 justify-center items-center ">
              {blogPosts && (
                <BlogList blogPosts={blogPosts} isOnHomepage amount={1} />
              )}
            </div>
          </div>
          <Button title="przejdź do bloga" href="/blog"></Button>
        </div>
        {/* <SimplePopup /> */}
      </div>
      {/* </div> */}
    </>
  );
}
