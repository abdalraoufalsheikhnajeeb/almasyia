import { TravelCover, Itinerary } from "../../components/DestinationGuide";
import type { Metadata } from "next";
import { Locale } from "../../../../i18n-config";
import { UAE } from "../../programs";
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
    path: "/tourismprogarams/uae",
    title: TOURISM_PROGRAMS_SEO.uae.title,
    imageUrl: "/images/travel/uae.webp",
    description: TOURISM_PROGRAMS_SEO.uae.description,
  });
}

const page = async ({ params }: { params: Promise<{ lang: string }> }) => {
  const lang = (await params).lang as Locale;
  const jsonLd = buildTouristTripJsonLd({
    name: TOURISM_PROGRAMS_SEO.uae.title[lang],
    imageUrl: "/images/travel/uae.webp",
    description: TOURISM_PROGRAMS_SEO.uae.description[lang],
    pageUrl: `${SITE_URL}/${lang}/tourismprogarams/uae`,
  });
  return (
    <div className="destination-page">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TravelCover lang={lang} slug="uae" title={TOURISM_PROGRAMS_SEO.uae.title[lang].split("|")[0].trim()} program />
      <Itinerary entries={UAE} lang={lang} />
    </div>
  );
};

export default page;
