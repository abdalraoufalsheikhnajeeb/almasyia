import ServiceIntro from "../../components/ServiceIntro";
import type { Metadata } from "next";
import { Locale } from "../../../../i18n-config";
import HotelReservationForm from "../../components/HotelReservationForm";
import HotelPlatforms from "../../components/HotelPlatforms";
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
    path: "/Services/hotelsReservation",
    title: SERVICES_SEO.hotelsReservation.title,
    description: SERVICES_SEO.hotelsReservation.description,
    imageUrl: "/images/travel/hotel.webp",
  });
}

const hotelDescription: Record<Locale, string> = {
  en: "Enjoy a luxurious hotel experience with AlNujoom AlMasiya, offering the best accommodation options in 3, 4, and 5-star hotels with exceptional services and stunning views.",
  ar: "استمتعوا بتجربة فندقية راقية مع شركة النجوم الماسية، التي تقدم أفضل خيارات الإقامة من فنادق 3 و4 و5 نجوم، مع خدمات متميزة وإطلالات رائعة.",
  ru: "Наслаждайтесь роскошным гостиничным опытом с AlNujoom AlMasiya, предлагающим лучшие варианты размещения в 3, 4 и 5-звездочных отелях с исключительным обслуживанием и потрясающими видами.",
};

export default async function page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = (await params).lang as Locale;
  const dic = await getDictionary(lang);
  const jsonLd = buildServiceJsonLd({
    name: SERVICES_SEO.hotelsReservation.title[lang],
    description: SERVICES_SEO.hotelsReservation.description[lang],
    serviceType: "Hotel Reservation",
    pageUrl: `${SITE_URL}/${lang}/Services/hotelsReservation`,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-14 lg:py-12">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="service-layout">
        <ServiceIntro lang={lang} title={dic.hotelReservation} description={dic.hoteltext} photo="/images/travel/hotel.webp"><p>{hotelDescription[lang]}</p></ServiceIntro>
        <div className="flex justify-center">
          <HotelReservationForm lang={lang} />
        </div>
      </div>
      <HotelPlatforms lang={lang} />
    </div>
  );
}
