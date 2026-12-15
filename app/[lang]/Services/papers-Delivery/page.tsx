import ServiceIntro from "../../components/ServiceIntro";
import type { Metadata } from "next";
import { Locale } from "../../../../i18n-config";
import DeliveryForm from "../../components/DeliveryForm";
import ServiceGuide from "../../components/ServiceGuide";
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
    path: "/Services/papers-Delivery",
    imageUrl: "/images/travel/delivery.webp",
    title: SERVICES_SEO["papers-Delivery"].title,
    description: SERVICES_SEO["papers-Delivery"].description,
  });
}

const page = async ({ params }: { params: Promise<{ lang: string }> }) => {
  const lang = (await params).lang as Locale;
  const dic = await getDictionary(lang);
  const jsonLd = buildServiceJsonLd({
    name: SERVICES_SEO["papers-Delivery"].title[lang],
    description: SERVICES_SEO["papers-Delivery"].description[lang],
    serviceType: "Document Delivery",
    pageUrl: `${SITE_URL}/${lang}/Services/papers-Delivery`,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-14 lg:py-12">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="service-layout">
        <ServiceIntro lang={lang} title={dic.delivery} description={dic.deliveryText} photo="/images/travel/delivery.webp" />
        <div className="flex justify-center">
          <DeliveryForm lang={lang} />
        </div>
      </div>
      <ServiceGuide lang={lang} service="documents" />
    </div>
  );
};
export default page;
