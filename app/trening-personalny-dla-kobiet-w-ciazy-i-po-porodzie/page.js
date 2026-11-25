import PageTemplate from "@/app/components/page-template";
import { client } from "@/lib/contentful/client";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

const DESCRIPTION =
  "Trening personalny dla kobiet w ciąży i po porodzie w Katowicach – ćwiczenia dopasowane do etapu ciąży i okresu po porodzie. Dobre Miejsce, ul. Waltera-Jankego 48/1, tel. 577 611 464.";

export const metadata = {
  title: "Trening personalny dla kobiet w ciąży i po porodzie | Dobre Miejsce",
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Trening personalny dla kobiet w ciąży i po porodzie | Dobre Miejsce",
    description: DESCRIPTION,
    url: "https://dobremiejsce-fizjoterapia.pl/trening-personalny-dla-kobiet-w-ciazy-i-po-porodzie",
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
    content_type: "treningPersonalnyDlaKobietWCiazy",
  });

  return res.items[0];
}

export default async function TreningPersonalnyDlaKobietWCiazy() {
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
