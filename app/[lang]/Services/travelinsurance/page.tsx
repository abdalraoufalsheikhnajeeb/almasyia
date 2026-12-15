import ServiceIntro from "../../components/ServiceIntro";
import type { Metadata } from "next";
import TravelInsuranceForm from "../../components/TravelInsuranceForm";
import { getDictionary } from "../../../../get-dictionary";
import { Locale } from "../../../../i18n-config";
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
    path: "/Services/travelinsurance",
    title: SERVICES_SEO.travelinsurance.title,
    description: SERVICES_SEO.travelinsurance.description,
    imageUrl: "/images/travel/insurance.webp",
  });
}

export default async function page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = (await params).lang as Locale;
  const dic = await getDictionary(lang);
  const jsonLd = buildServiceJsonLd({
    name: SERVICES_SEO.travelinsurance.title[lang],
    description: SERVICES_SEO.travelinsurance.description[lang],
    serviceType: "Travel Insurance",
    schemaType: SERVICES_SEO.travelinsurance.schemaType ?? "Service",
    pageUrl: `${SITE_URL}/${lang}/Services/travelinsurance`,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-14 lg:py-12">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="service-layout">
        <ServiceIntro lang={lang} title={dic.travelInsurance} description={dic.insuranceText} photo="/images/travel/insurance.webp" />
        <div className="flex justify-center">
          <TravelInsuranceForm lang={lang} />
        </div>
      </div>
    </div>
  );
}
