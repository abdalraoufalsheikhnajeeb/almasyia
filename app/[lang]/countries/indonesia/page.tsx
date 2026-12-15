import { TravelCover, Places } from "../../components/DestinationGuide";
import type { Metadata } from "next";

import { Locale } from "../../../../i18n-config";
import { Indonesia } from "../../destinations/Indonesia";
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
    <div className="destination-page">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TravelCover lang={lang} slug="indonesia" title={heading} />
      <Places entries={Indonesia} lang={lang} />
      <div className="destination-info">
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
