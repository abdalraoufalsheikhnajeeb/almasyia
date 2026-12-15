import Image from "next/image";
import type { Metadata } from "next";

import { Locale } from "../../../../i18n-config";
import { Thailand } from "../../destinations/Thailand";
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
    path: "/countries/thailand",
    title: COUNTRIES_SEO.thailand.title,
    description: COUNTRIES_SEO.thailand.description,
    imageUrl: "/images/travel/thailand.webp",
  });
}

const page = async ({ params }: { params: Promise<{ lang: string }> }) => {
  const lang = (await params).lang as Locale;
  const jsonLd = buildCountryJsonLd({
    name: COUNTRIES_SEO.thailand.title[lang],
    description: COUNTRIES_SEO.thailand.description[lang],
    imageUrl: "/images/travel/thailand.webp",
    pageUrl: `${SITE_URL}/${lang}/countries/thailand`,
  });
  const heading =
    lang === "ar" ? "السفر إلى تايلاند" : lang === "ru" ? "Путешествие в Таиланд" : "Travel to Thailand";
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
      {Thailand.map((item, index) => {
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
              ? "Notes:"
              : lang === "ar"
              ? "ملاحظات:"
              : "Примечания:"}
          </h2>
          <p>
            {lang === "en"
              ? "You can visit Thailand all year round, but the best months to visit are November, December, January, and February."
              : lang === "ar"
              ? "يمكن زيارة تايلاند على مدار العام، ولكن أفضل الأشهر للزيارة: نوفمبر، ديسمبر، يناير، فبراير."
              : "Вы можете посетить Таиланд в любое время года, но лучшее время для посещения - ноябрь, декабрь, январь и февраль."}
          </p>
          <p>
            {lang === "en"
              ? "Currency: Thai Baht"
              : lang === "ar"
              ? "العملة: البات التايلاندي"
              : "Валюта: тайский бат"}
          </p>
        </div>

        <h2 className="text-center text-accent text-2xl font-bold mb-4">
          {lang === "en"
            ? "Recommended Markets:"
            : lang === "ar"
            ? "أسواق مقترحة للزيارة:"
            : "Рекомендуемые рынки:"}
        </h2>

        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={lang === "ar" ? "جدول معلومات السفر 1" : lang === "ru" ? "Таблица информации для поездки 1" : "Travel information table 1"}>
          <table className="min-w-full bg-white shadow-md rounded-lg">
            <thead>
              <tr>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Bangkok"
                    : lang === "ar"
                    ? "بانكوك"
                    : "Бангкок"}
                </th>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Phuket"
                    : lang === "ar"
                    ? "بوكيت"
                    : "Пхукет"}
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 7 }).map((_, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Chatuchak Market",
                          "Siam Paragon",
                          "CentralWorld",
                          "Platinum Fashion Mall",
                          "Asiatique The Riverfront",
                          "Terminal 21",
                          "China Town",
                        ][index]
                      : lang === "ar"
                      ? [
                          "سوق شاتوشاك",
                          "مجمع سيام باراجون",
                          "سنترالوورلد",
                          "مول بلاتينيوم",
                          "آسياتيك",
                          "تيرمنال 21",
                          "الحي الصيني",
                        ][index]
                      : [
                          "Рынок Чатучак",
                          "Сиам Парагон",
                          "СентралВорлд",
                          "Платинум Фэшн Молл",
                          "Азиатик Набережная",
                          "Терминал 21",
                          "Чайна Таун",
                        ][index]}
                  </td>
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Jungceylon",
                          "Phuket Weekend Market",
                          "Chillva Market",
                          "Malin Plaza",
                          "Premium Outlet Phuket",
                          "Central Festival Phuket",
                          "Boat Avenue Mall Phuket",
                        ][index]
                      : lang === "ar"
                      ? [
                          "جونغسيلون",
                          "سوق نهاية الأسبوع في بوكيت",
                          "سوق تشيلفا",
                          "مالين بلازا",
                          "المنافذ الفاخرة في بوكيت",
                          "سنترال فستيفال بوكيت",
                          "مول بوت أفينيو بوكيت",
                        ][index]
                      : [
                          "Джунгцейлон",
                          "Уикенд-рынок Пхукет",
                          "Чиллва Маркет",
                          "Малин Плаза",
                          "Премиум Аутлет Пхукет",
                          "Централ Фестиваль Пхукет",
                          "Боат Авеню Молл Пхукет",
                        ][index]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="text-center text-accent text-2xl font-bold mb-4 mt-8">
          {lang === "en"
            ? "Recommended Restaurants:"
            : lang === "ar"
            ? "مطاعم مقترحة للزيارة:"
            : "Рекомендуемые рестораны:"}
        </h2>

        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={lang === "ar" ? "جدول معلومات السفر 2" : lang === "ru" ? "Таблица информации для поездки 2" : "Travel information table 2"}>
          <table className="min-w-full bg-white shadow-md rounded-lg">
            <thead>
              <tr>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Bangkok"
                    : lang === "ar"
                    ? "بانكوك"
                    : "Бангкок"}
                </th>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Phuket"
                    : lang === "ar"
                    ? "بوكيت"
                    : "Пхукет"}
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 7 }).map((_, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Gaggan",
                          "Bo.Lan",
                          "Nahm",
                          "Issaya Siamese Club",
                          "Eat Me",
                          "Le Du",
                          "Sorn",
                        ][index]
                      : lang === "ar"
                      ? [
                          "جاجان",
                          "بو لان",
                          "نهام",
                          "إيسايا سياميزي كلوب",
                          "إيت مي",
                          "لو دو",
                          "سورن",
                        ][index]
                      : [
                          "Гагган",
                          "Бо.Лан",
                          "Нам",
                          "Иссая Сиамес Клаб",
                          "Ит Ми",
                          "Ле Ду",
                          "Сорн",
                        ][index]}
                  </td>
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Blue Elephant",
                          "Bampot Kitchen & Bar",
                          "Ka Jok See",
                          "Raya Restaurant",
                          "Tu Kab Khao Restaurant",
                          "Kan Eang @ Pier",
                          "Black Ginger",
                        ][index]
                      : lang === "ar"
                      ? [
                          "بلو إليفانت",
                          "بامبوت كيتشن آند بار",
                          "كا جوك سي",
                          "مطعم رايا",
                          "مطعم تو كاب كاو",
                          "كان إينغ آت بير",
                          "بلاك جينجر",
                        ][index]
                      : [
                          "Блу Элефант",
                          "Бампот Кухня и Бар",
                          "Ка Джок Си",
                          "Райя Ресторан",
                          "Ту Каб Кхао Ресторан",
                          "Кан Еанг @ Пирс",
                          "Блэк Джинджер",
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
