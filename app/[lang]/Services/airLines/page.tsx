import type { Metadata } from "next";
import { getDictionary } from "../../../../get-dictionary";
import { Locale } from "../../../../i18n-config";
import FlightBookingForm from "../../components/FlightBookingForm";
import ServiceGuide from "../../components/ServiceGuide";
import Slider from "../../components/Slider";
import { partners, agents } from "../../data";
import { buildPageMetadata, buildServiceJsonLd, SITE_URL } from "../../seo";
import { SERVICES_SEO } from "../../seo-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata({
    lang: lang as Locale,
    path: "/Services/airLines",
    imageUrl: "/images/travel/flight.webp",
    title: SERVICES_SEO.airLines.title,
    description: SERVICES_SEO.airLines.description,
  });
}

export default async function page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = (await params).lang as Locale;
  const dic = await getDictionary(lang);
  const sliderLabels = { currLang: lang, learnMore: dic.learnMore };
  const jsonLd = buildServiceJsonLd({
    name: SERVICES_SEO.airLines.title[lang],
    description: SERVICES_SEO.airLines.description[lang],
    serviceType: "Flight Booking",
    pageUrl: `${SITE_URL}/${lang}/Services/airLines`,
  });

  return (
    <div className="flex flex-col items-center gap-3 pb-12 pt-4">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="sr-only">{SERVICES_SEO.airLines.title[lang]}</h1>
      <Slider dic={sliderLabels} title={dic.agents} data={agents} compact />
      <div className="w-full flex justify-center px-4">
        <FlightBookingForm dic={{ currLang: lang }} />
      </div>
      <Slider dic={sliderLabels} title={dic.OurPartners} data={partners} compact />
      <ServiceGuide lang={lang} service="travel" />
    </div>
  );
}
