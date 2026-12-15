import { TravelCover, Places } from "../../components/DestinationGuide";
import type { Metadata } from "next";

import { Locale } from "../../../../i18n-config";
import { Georgia } from "../../destinations/Georgia";
import { buildPageMetadata, buildCountryJsonLd, SITE_URL } from "../../seo";
import { COUNTRIES_SEO } from "../../seo-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata({
    lang: lang as Locale,
    path: "/countries/georgia",
    title: COUNTRIES_SEO.georgia.title,
    description: COUNTRIES_SEO.georgia.description,
    imageUrl: "/images/travel/georgia.webp",
  });
}

const page = async ({ params }: { params: Promise<{ lang: string }> }) => {
  const lang = (await params).lang as Locale;
  const jsonLd = buildCountryJsonLd({
    name: COUNTRIES_SEO.georgia.title[lang],
    description: COUNTRIES_SEO.georgia.description[lang],
    imageUrl: "/images/travel/georgia.webp",
    pageUrl: `${SITE_URL}/${lang}/countries/georgia`,
  });
  const heading =
    lang === "ar" ? "السفر إلى جورجيا" : lang === "ru" ? "Путешествие в Грузию" : "Travel to Georgia";
  return (
    <div className="destination-page">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TravelCover lang={lang} slug="georgia" title={heading} />
      <Places entries={Georgia} lang={lang} />
    </div>
  );
};

export default page;
