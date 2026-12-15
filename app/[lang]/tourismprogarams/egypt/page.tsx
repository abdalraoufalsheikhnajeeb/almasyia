import { TravelCover, Itinerary } from "../../components/DestinationGuide";
import type { Metadata } from "next";
import { Locale } from "../../../../i18n-config";
import { Egypt } from "../../programs";
import { buildPageMetadata, buildTouristTripJsonLd, SITE_URL } from "../../seo";
import { TOURISM_PROGRAMS_SEO } from "../../seo-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata({
    lang: lang as Locale,
    path: "/tourismprogarams/egypt",
    title: TOURISM_PROGRAMS_SEO.egypt.title,
    imageUrl: "/images/travel/egypt.webp",
    description: TOURISM_PROGRAMS_SEO.egypt.description,
  });
}

const page = async ({ params }: { params: Promise<{ lang: string }> }) => {
  const lang = (await params).lang as Locale;
  const jsonLd = buildTouristTripJsonLd({
    name: TOURISM_PROGRAMS_SEO.egypt.title[lang],
    imageUrl: "/images/travel/egypt.webp",
    description: TOURISM_PROGRAMS_SEO.egypt.description[lang],
    pageUrl: `${SITE_URL}/${lang}/tourismprogarams/egypt`,
  });
  return (
    <div className="destination-page">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TravelCover lang={lang} slug="egypt" title={TOURISM_PROGRAMS_SEO.egypt.title[lang].split("|")[0].trim()} program />
      <Itinerary entries={Egypt} lang={lang} />
    </div>
  );
};

export default page;
