import ServiceIntro from "../../components/ServiceIntro";
import type { Metadata } from "next";
import { Locale } from "../../../../i18n-config";
import TaxiDeliveryForm from "../../components/TaxiDeliveryForm";
import { getDictionary } from "../../../../get-dictionary";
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
    path: "/Services/taxis",
    title: SERVICES_SEO.taxis.title,
    description: SERVICES_SEO.taxis.description,
    imageUrl: "/images/travel/taxi.webp",
  });
}

const page = async ({ params }: { params: Promise<{ lang: string }> }) => {
  const lang = (await params).lang as Locale;
  const dic = await getDictionary(lang);
  const jsonLd = buildServiceJsonLd({
    name: SERVICES_SEO.taxis.title[lang],
    description: SERVICES_SEO.taxis.description[lang],
    serviceType: "Airport Transfer",
    schemaType: SERVICES_SEO.taxis.schemaType ?? "Service",
    pageUrl: `${SITE_URL}/${lang}/Services/taxis`,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-14 lg:py-12">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="service-layout">
        <ServiceIntro lang={lang} title={dic.airportTaxi} description={dic.airportTaxiText} photo="/images/travel/taxi.webp" />
        <div className="flex justify-center">
          <TaxiDeliveryForm lang={lang} />
        </div>
      </div>
    </div>
  );
};
export default page;
