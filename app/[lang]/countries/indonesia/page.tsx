import Image from "next/image";
import type { Metadata } from "next";

import { Locale } from "../../../../i18n-config";
import { Indonesia } from "../../destinations/Indonesia";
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
    path: "/countries/indonesia",
    title: COUNTRIES_SEO.indonesia.title,
    description: COUNTRIES_SEO.indonesia.description,
    imageUrl: "/images/travel/indonesia.webp",
  });
}

const page = async ({ params }: { params: Promise<{ lang: string }> }) => {
  const lang = (await params).lang as Locale;
  const jsonLd = buildCountryJsonLd({
    name: COUNTRIES_SEO.indonesia.title[lang],
    description: COUNTRIES_SEO.indonesia.description[lang],
    imageUrl: "/images/travel/indonesia.webp",
    pageUrl: `${SITE_URL}/${lang}/countries/indonesia`,
  });
  const heading =
    lang === "ar" ? "السفر إلى إندونيسيا" : lang === "ru" ? "Путешествие в Индонезию" : "Travel to Indonesia";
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
      {Indonesia.map((item, index) => {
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
              ? "Currency: Indonesian Rupiah"
              : lang === "ar"
              ? "العملة المتداولة: الروبية"
              : "Валюта: индонезийская рупия"}
          </p>
          <p>
            {lang === "en"
              ? "Official Language: Indonesian"
              : lang === "ar"
              ? "اللغة الرسمية: لغة إندونيسيا"
              : "Официальный язык: индонезийский"}
          </p>
          <p>
            {lang === "en"
              ? "Best time to visit: January, February, June, July, August"
              : lang === "ar"
              ? "أفضل وقت للزيارة: يناير، فبراير، يونيو، يوليو، أغسطس"
              : "Лучшее время для посещения: январь, февраль, июнь, июль, август"}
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
                    ? "Jakarta"
                    : lang === "ar"
                    ? "جاكرتا"
                    : "Джакарта"}
                </th>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Bali"
                    : lang === "ar"
                    ? "جزيرة بالي"
                    : "Бали"}
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 6 }).map((_, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Tanah Abang Market",
                          "Pasar Baru",
                          "Mangga Dua Square",
                          "Thamrin City",
                          "Plaza Indonesia",
                          "Grand Indonesia Shopping Town",
                        ][index]
                      : lang === "ar"
                      ? [
                          "سوق تانه أبانغ",
                          "بازار بارو",
                          "مانغا دوا سكوير",
                          "تامرين سيتي",
                          "بلازا إندونيسيا",
                          "جراند إندونيسيا شوبينغ تاون",
                        ][index]
                      : [
                          "Рынок Тана Абанг",
                          "Пасар Бару",
                          "Мангга Дуа Сквер",
                          "Тамрин Сити",
                          "Плаза Индонезия",
                          "Гранд Индонезия Шоппинг Таун",
                        ][index]}
                  </td>
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Ubud Market",
                          "Kuta Art Market",
                          "Beachwalk Shopping Center",
                          "Discovery Shopping Mall",
                          "Bali Collection",
                          "Mal Bali Galeria",
                        ][index]
                      : lang === "ar"
                      ? [
                          "سوق أوبود",
                          "سوق فن كوتا",
                          "مركز بيشوالك للتسوق",
                          "ديسكفري شوبينغ مول",
                          "مجمع بالي",
                          "مال بالي غاليريا",
                        ][index]
                      : [
                          "Рынок Убуд",
                          "Кута Арт Маркет",
                          "Торговый центр Бичволк",
                          "Торговый центр Дискавери",
                          "Бали Коллекшн",
                          "Мал Бали Галерея",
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
                    ? "Jakarta"
                    : lang === "ar"
                    ? "جاكرتا"
                    : "Джакарта"}
                </th>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Bali"
                    : lang === "ar"
                    ? "جزيرة بالي"
                    : "Бали"}
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 6 }).map((_, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Lara Djonggrang",
                          "Bunga Rampai",
                          "Seribu Rasa",
                          "Plataran Menteng",
                          "Kembang Goela",
                          "Bunga Pepaya",
                        ][index]
                      : lang === "ar"
                      ? [
                          "لارا جونغراغ",
                          "بونغا رامباي",
                          "سيريبو راسا",
                          "بلاتاران منتينغ",
                          "كمبانغ غويلا",
                          "بونغا بيبايا",
                        ][index]
                      : [
                          "Лара Джонггранг",
                          "Бунга Рампаи",
                          "Серибу Раса",
                          "Платаран Менгтенг",
                          "Кембанг Гоела",
                          "Бунга Папайя",
                        ][index]}
                  </td>
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Locavore",
                          "Mozaic",
                          "Mama San",
                          "Merah Putih",
                          "Barbacoa",
                          "Sarong",
                        ][index]
                      : lang === "ar"
                      ? [
                          "لوكافور",
                          "موزاييك",
                          "ماما سان",
                          "ميره بوتيه",
                          "بارباكوا",
                          "سارونغ",
                        ][index]
                      : [
                          "Локавор",
                          "Мозаик",
                          "Мама Сан",
                          "Мерах Путих",
                          "Барбакоа",
                          "Саронг",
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
