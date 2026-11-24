import PageTemplate from "@/app/components/page-template";
import { client } from "@/lib/contentful/client";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

const DESCRIPTION =
  "Osteopata dla niemowląt, dzieci i dorosłych w Katowicach. W Dobrym Miejscu osteopatia jest połączona z fizjoterapią dziecięcą. ul. Waltera-Jankego 48/1, tel. 577 611 464.";

export const metadata = {
  title: "Osteopata dziecięcy Katowice | Dobre Miejsce",
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Osteopata dziecięcy Katowice | Dobre Miejsce",
    description: DESCRIPTION,
    url: "https://dobremiejsce-fizjoterapia.pl/osteopata-dzieciecy",
    siteName: "Dobre Miejsce - fizjoterapia dzieci",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://dobremiejsce-fizjoterapia.pl/baby-hero.jpg",
        width: 1920,
        height: 1272,
        alt: "Fizjoterapia dzieci",
      },
    ],
  },
};

async function getContentfulContent() {
  const res = await client.getEntries({
    content_type: "osteopatiaDziecica",
  });

  return res.items[0];
}

export default async function OsteopataDzieciecy() {
  const content = await getContentfulContent();

  return (
    <>
      <PageTemplate
        title={content.fields.title}
        lead={content.fields.lead}
        img={`https:${
          content.fields.image ? content.fields.image.fields.file.url : ""
        }`}
        alt={content.fields.image?.fields?.description || ""}
        bannerTitle={content.fields.bannerTitle || ""}
        bannerBody={documentToReactComponents(content.fields.bannerBody) || ""}
      >
        {documentToReactComponents(content.fields.body)}
      </PageTemplate>
    </>
  );
}
