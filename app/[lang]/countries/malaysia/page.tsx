import Image from "next/image";
import type { Metadata } from "next";

import { Locale } from "../../../../i18n-config";
import { Malaysia } from "../../destinations/Malaysia";
import Link from "next/link";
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
    path: "/countries/malaysia",
    title: COUNTRIES_SEO.malaysia.title,
    description: COUNTRIES_SEO.malaysia.description,
    imageUrl: "/images/travel/malaysia.webp",
  });
}

const page = async ({ params }: { params: Promise<{ lang: string }> }) => {
  const lang = (await params).lang as Locale;
  const jsonLd = buildCountryJsonLd({
    name: COUNTRIES_SEO.malaysia.title[lang],
    description: COUNTRIES_SEO.malaysia.description[lang],
    imageUrl: "/images/travel/malaysia.webp",
    pageUrl: `${SITE_URL}/${lang}/countries/malaysia`,
  });
  const heading =
    lang === "ar" ? "السفر إلى ماليزيا" : lang === "ru" ? "Путешествие в Малайзию" : "Travel to Malaysia";
  return (
    <div className="container mx-auto pt-4 p-4">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-center text-accent text-3xl lg:text-4xl font-bold my-4">
        {heading}
      </h1>
      {Malaysia.map((item, index) => {
        const {
          nameEN,
          nameAR,
          nameRU,
          src,
          url,
          descriptionAR,
          descriptionEN,
          descriptionRU,
        } = item;
        const title = (lang === "en" ? nameEN : lang === "ar" ? nameAR : nameRU) || nameEN || nameAR || nameRU;
        const description =
          lang === "en"
            ? descriptionEN
            : lang === "ar"
            ? descriptionAR
            : descriptionRU;

        if (!description && !src) {
          return (
            <div key={index}>
              {title && <h2 className="text-center text-accent text-2xl font-bold mb-4">
                {title}
              </h2>}
            </div>
          );
        }

        return (
          <div key={index} className="mb-8 box">
            <div className="flex flex-col  gap-4 lg:flex-row items-center ">
              <div className="flex min-w-0 max-w-full flex-col break-words [overflow-wrap:anywhere] lg:w-2/3">
                {title && <h2 className="text-center text-accent text-2xl font-bold mb-6">
                  {title}
                </h2>}
                <p className=" text-start text-lg">{description}</p>
                {url && (
                <Link
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-blue-600 text-start text-sm"
                >
                  {url}
                </Link>
                )}
              </div>

              {src && (
                <div className="lg:w-1/3 w-full mt-4 lg:mt-0 self-end">
                  <Image
                    src={src}
                    quality={60}
                    alt={title}
                    width={500}
                    height={300}
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className=" w-full  rounded-ee-2xl rounded-es-2xl rounded-lg"
                  />
                </div>
              )}
            </div>
          </div>
        );
      })}
      <div className="container mx-auto p-4 mb-8 pt-6 lg:ps-4 bg-[#34689447] rounded-lg border-white border shadow-xl overflow-hidden">
        <div className="mb-8">
          <h2 className="text-center text-accent text-2xl font-bold mb-4">
            {lang === "en"
              ? "Best time to visit Malaysia:"
              : lang === "ar"
              ? "أفضل وقت للسفر إلى ماليزيا:"
              : "Лучшее время для посещения Малайзии:"}
          </h2>
          <p>
            {lang === "en"
              ? "June, July, August, and September"
              : lang === "ar"
              ? "خلال الأشهر: حزيران، تموز، آب، وأيلول"
              : "июнь, июль, август и сентябрь"}
          </p>
          <p>
            {lang === "en"
              ? "Currency: Malaysian Ringgit"
              : lang === "ar"
              ? "العملة: الرينغيت الماليزي"
              : "Валюта: малайзийский ринггит"}
          </p>
        </div>

        <h2 className="text-center text-accent text-2xl font-bold mb-4">
          {lang === "en"
            ? "Main Attractions:"
            : lang === "ar"
            ? "معالم مقترحة للفندق:"
            : "Основные достопримечательности:"}
        </h2>

        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={lang === "ar" ? "جدول معلومات السفر 1" : lang === "ru" ? "Таблица информации для поездки 1" : "Travel information table 1"}>
          <table className="min-w-full bg-white shadow-md rounded-lg">
            <thead>
              <tr>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Kuala Lumpur"
                    : lang === "ar"
                    ? "كوالا لمبور"
                    : "Куала-Лумпур"}
                </th>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Penang"
                    : lang === "ar"
                    ? "بينانغ"
                    : "Пенанг"}
                </th>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Langkawi"
                    : lang === "ar"
                    ? "لنكاوي"
                    : "Лангкави"}
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 5 }).map((_, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Petronas Twin Towers",
                          "Batu Caves",
                          "Menara Kuala Lumpur",
                          "Sunway Lagoon",
                          "Perdana Botanical Gardens",
                        ][index]
                      : lang === "ar"
                      ? [
                          "أبراج بتروناس التوأم",
                          "كهوف باتو",
                          "منارة كوالالمبور",
                          "صنواي لاجون",
                          "حدائق بردانا النباتية",
                        ][index]
                      : [
                          "Башни Петронас",
                          "Пещеры Бату",
                          "Менара Куала-Лумпур",
                          "Санвэй Лагун",
                          "Ботанические сады Пердана",
                        ][index]}
                  </td>
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Penang Hill",
                          "Kek Lok Si Temple",
                          "Cheong Fatt Tze Mansion",
                          "Penang National Park",
                          "Penang Bridge",
                        ][index]
                      : lang === "ar"
                      ? [
                          "تلة بينانغ",
                          "معبد كيك لوك سي",
                          "قصر تشيونغ فات تزي",
                          "حديقة بينانغ الوطنية",
                          "جسر بينانغ",
                        ][index]
                      : [
                          "Холм Пенанг",
                          "Храм Кек Лок Си",
                          "Особняк Чеонг Фат Тзе",
                          "Национальный парк Пенанг",
                          "Мост Пенанг",
                        ][index]}
                  </td>
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Langkawi Sky Bridge",
                          "Eagle Square",
                          "Pantai Cenang",
                          "Tanjung Rhu Beach",
                          "Langkawi Wildlife Park",
                        ][index]
                      : lang === "ar"
                      ? [
                          "جسر السماء لنكاوي",
                          "ساحة النسر",
                          "شاطئ سينانج",
                          "شاطئ تانجونغ رو",
                          "منتزه الحياة البرية لنكاوي",
                        ][index]
                      : [
                          "Мост в небо Лангкави",
                          "Площадь Орла",
                          "Пляж Пантай Ченанг",
                          "Пляж Танджунг Ру",
                          "Парк дикой природы Лангкави",
                        ][index]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="text-center text-accent text-2xl font-bold mb-4 mt-8">
          {lang === "en"
            ? "Recommended Markets:"
            : lang === "ar"
            ? "أسواق مقترحة للزيارة:"
            : "Рекомендуемые рынки:"}
        </h2>

        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={lang === "ar" ? "جدول معلومات السفر 2" : lang === "ru" ? "Таблица информации для поездки 2" : "Travel information table 2"}>
          <table className="min-w-full bg-white shadow-md rounded-lg">
            <thead>
              <tr>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Kuala Lumpur"
                    : lang === "ar"
                    ? "كوالا لمبور"
                    : "Куала-Лумпур"}
                </th>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Penang"
                    : lang === "ar"
                    ? "بينانغ"
                    : "Пенанг"}
                </th>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Langkawi"
                    : lang === "ar"
                    ? "لنكاوي"
                    : "Лангкави"}
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 5 }).map((_, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Suria KLCC",
                          "Pavilion Kuala Lumpur",
                          "Mid Valley Megamall",
                          "Central Market",
                          "Petaling Street Market",
                        ][index]
                      : lang === "ar"
                      ? [
                          "سوريا كي إل سي سي",
                          "جناح كوالالمبور",
                          "ميغامول الوادي الأوسط",
                          "السوق المركزي",
                          "سوق بيتالينغ ستريت",
                        ][index]
                      : [
                          "Сурия КЛСС",
                          "Павильон Куала-Лумпур",
                          "Мид Вэлли Мегамолл",
                          "Центральный рынок",
                          "Рынок Петалинг-стрит",
                        ][index]}
                  </td>
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Queensbay Mall",
                          "Gurney Plaza",
                          "Penang Times Square",
                          "Prangin Mall",
                          "Komtar",
                        ][index]
                      : lang === "ar"
                      ? [
                          "كوينسباي مول",
                          "غورني بلازا",
                          "بينانغ تايمز سكوير",
                          "برانجين مول",
                          "كومتار",
                        ][index]
                      : [
                          "Куинсбей Молл",
                          "Герни Плаза",
                          "Пенанг Таймс Сквер",
                          "Прангин Молл",
                          "Комтар",
                        ][index]}
                  </td>
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Cenang Mall",
                          "The Zon Duty-Free",
                          "Langkawi Fair Shopping Mall",
                          "Langkawi Parade",
                          "Jetty Point Duty-Free Complex",
                        ][index]
                      : lang === "ar"
                      ? [
                          "سينانغ مول",
                          "ذا زون ديوتي فري",
                          "مول لنكاوي فير",
                          "موكب لنكاوي",
                          "مجمع جيتي بوينت ديوتي فري",
                        ][index]
                      : [
                          "Сенанг Молл",
                          "The Zon Duty-Free",
                          "Торговый центр Лангкави Фэр",
                          "Парад Лангкави",
                          "Комплекс беспошлинной торговли Джетти Пойнт",
                        ][index]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default page;
