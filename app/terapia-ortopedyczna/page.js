import PageTemplate from "@/app/components/page-template";
import { client } from "@/lib/contentful/client";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

const DESCRIPTION =
  "Terapia ortopedyczna dzieci i młodzieży w Katowicach: ból kolan, stóp i pleców, powrót do sprawności po urazach i zabiegach. Dobre Miejsce, ul. Waltera-Jankego 48/1, tel. 577 611 464.";

export const metadata = {
  title: "Terapia ortopedyczna dla dzieci i młodzieży Katowice | Dobre Miejsce",
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Terapia ortopedyczna dla dzieci i młodzieży Katowice | Dobre Miejsce",
    description: DESCRIPTION,
    url: "https://dobremiejsce-fizjoterapia.pl/terapia-ortopedyczna",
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
    content_type: "terapiaOrtopedyczna",
  });

  return res.items[0];
}

export default async function TerapiaOrtopedyczna() {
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
