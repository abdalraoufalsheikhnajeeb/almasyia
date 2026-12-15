import { TravelCover, Itinerary } from "../../components/DestinationGuide";
import type { Metadata } from "next";
import { Locale } from "../../../../i18n-config";
import { Thailand } from "../../programs";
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
    path: "/tourismprogarams/thailand",
    title: TOURISM_PROGRAMS_SEO.thailand.title,
    imageUrl: "/images/travel/thailand.webp",
    description: TOURISM_PROGRAMS_SEO.thailand.description,
  });
}

const page = async ({ params }: { params: Promise<{ lang: string }> }) => {
  const lang = (await params).lang as Locale;
  const jsonLd = buildTouristTripJsonLd({
    name: TOURISM_PROGRAMS_SEO.thailand.title[lang],
    imageUrl: "/images/travel/thailand.webp",
    description: TOURISM_PROGRAMS_SEO.thailand.description[lang],
    pageUrl: `${SITE_URL}/${lang}/tourismprogarams/thailand`,
  });
  return (
    <div className="destination-page">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TravelCover lang={lang} slug="thailand" title={TOURISM_PROGRAMS_SEO.thailand.title[lang].split("|")[0].trim()} program />
      <Itinerary entries={Thailand} lang={lang} />
    </div>
  );
};

export default page;
