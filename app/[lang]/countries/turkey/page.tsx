import { TravelCover, Places } from "../../components/DestinationGuide";
import type { Metadata } from "next";

import { Locale } from "../../../../i18n-config";
import { Turkey } from "../../destinations/Turkey";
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
    path: "/countries/turkey",
    title: COUNTRIES_SEO.turkey.title,
    description: COUNTRIES_SEO.turkey.description,
    imageUrl: "/images/travel/turkey.webp",
  });
}

const page = async ({ params }: { params: Promise<{ lang: string }> }) => {
  const lang = (await params).lang as Locale;
  const jsonLd = buildCountryJsonLd({
    name: COUNTRIES_SEO.turkey.title[lang],
    description: COUNTRIES_SEO.turkey.description[lang],
    imageUrl: "/images/travel/turkey.webp",
    pageUrl: `${SITE_URL}/${lang}/countries/turkey`,
  });
  const heading =
    lang === "ar" ? "السفر إلى تركيا" : lang === "ru" ? "Путешествие в Турцию" : "Travel to Turkey";
  return (
    <div className="destination-page">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TravelCover lang={lang} slug="turkey" title={heading} />
      <Places entries={Turkey} lang={lang} />

      <div className="destination-info">
        <div className="mb-8">
          <h2 className="text-center text-accent text-2xl font-bold mb-4">
            {lang === "en"
              ? "Best time to visit Turkey:"
              : lang === "ar"
              ? "أفضل وقت لزيارة تركيا:"
              : "Лучшее время для посещения Турции:"}
          </h2>
          <p>
            {lang === "en"
              ? "Turkey can be quite hot and humid in the summer, while spring and autumn (April, May, and mid-September to October) are the best times to visit."
              : lang === "ar"
              ? "نظرًا لأن تركيا تشهد صيفًا حارًا ورطبًا، فإن فصل الربيع والخريف (أبريل ومايو ومنتصف سبتمبر وأكتوبر) هي أفضل وقت للزيارة."
              : "Турция может быть довольно жаркой и влажной летом, поэтому весна и осень (апрель, май и середина сентября до октября) - лучшее время для посещения."}
          </p>
          <p>
            {lang === "en"
              ? "Currency: Turkish Lira"
              : lang === "ar"
              ? "العملة: الليرة التركية"
              : "Валюта: турецкая лира"}
          </p>
          <p>
            {lang === "en"
              ? "Language: Turkish"
              : lang === "ar"
              ? "اللغة: التركية"
              : "Язык: турецкий"}
          </p>
        </div>

        <h2 className="text-center text-accent text-2xl font-bold mb-4">
          {lang === "en"
            ? "Recommended Markets:"
            : lang === "ar"
            ? "أسواق مقترحة:"
            : "Рекомендуемые рынки:"}
        </h2>

        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={lang === "ar" ? "جدول معلومات السفر 1" : lang === "ru" ? "Таблица информации для поездки 1" : "Travel information table 1"}>
          <table className="min-w-full bg-white shadow-md rounded-lg">
            <thead>
              <tr>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Istanbul"
                    : lang === "ar"
                    ? "إسطنبول"
                    : "Стамбул"}
                </th>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Ankara"
                    : lang === "ar"
                    ? "أنقرة"
                    : "Анкара"}
                </th>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en" ? "Izmir" : lang === "ar" ? "إزمير" : "Измир"}
                </th>
                <th scope="col" className="px-4 py-2 text-center bg-blue-600 text-white">
                  {lang === "en"
                    ? "Trabzon"
                    : lang === "ar"
                    ? "طرابزون"
                    : "Трабзон"}
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 7 }).map((_, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Grand Bazaar",
                          "Mısır Çarşısı",
                          "Istinye Park",
                          "Kanyon",
                          "City Nisantasi",
                          "Zorlu Center",
                          "Aqua Florya",
                        ][index]
                      : lang === "ar"
                      ? [
                          "البازار الكبير",
                          "سوق مصر",
                          "إستينيه بارك",
                          "كانيون",
                          "سيتيز نيشانتاشي",
                          "زورلو سنتر",
                          "أكوا فلوريا",
                        ][index]
                      : [
                          "Гранд базар",
                          "Египетский рынок",
                          "Истинье Парк",
                          "Каньон",
                          "Ситиз Нишанташи",
                          "Центр Зорлу",
                          "Аква Флория",
                        ][index]}
                  </td>
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Atakule",
                          "AnkaMall",
                          "Armada",
                          "Panora",
                          "Kentpark",
                          "Next Level",
                          "One Tower",
                        ][index]
                      : lang === "ar"
                      ? [
                          "أتاكول",
                          "أنكا مول",
                          "أرمادا",
                          "بانورا",
                          "كينتبارك",
                          "المستوى التالي",
                          "برج واحد",
                        ][index]
                      : [
                          "Атакуле",
                          "АнкаМолл",
                          "Армада",
                          "Панора",
                          "Кентпарк",
                          "Следующий уровень",
                          "Одна башня",
                        ][index]}
                  </td>
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Forum Bornova",
                          "Kemeralti Bazaar",
                          "Agora",
                          "Konak Pier",
                          "Optimum",
                          "MaviBahce",
                          "Park Bornova",
                        ][index]
                      : lang === "ar"
                      ? [
                          "منتدى بورنوفا",
                          "بازار كيميرالتي",
                          "أغورا",
                          "كوناك بير",
                          "أوبتيموم",
                          "مابي بهجة",
                          "بارك بورنوفا",
                        ][index]
                      : [
                          "Форум Борнова",
                          "Кемералти Базар",
                          "Агора",
                          "Конак Пир",
                          "Оптимум",
                          "МавиБахче",
                          "Парк Борнова",
                        ][index]}
                  </td>
                  <td className="px-4 text-center py-2">
                    {lang === "en"
                      ? [
                          "Forum Trabzon",
                          "Varlıbaş",
                          "Cevahir Outlet",
                          "Trabzon Meydan",
                          "Sera Gölü",
                          "Avrasya Pazarı",
                          "Trabzon Hali",
                        ][index]
                      : lang === "ar"
                      ? [
                          "منتدى طرابزون",
                          "فارليباش",
                          "سوق جواهر",
                          "طرابزون ميدان",
                          "سيرا غولو",
                          "بازار أفراسيا",
                          "طرابزون هالي",
                        ][index]
                      : [
                          "Форум Трабзон",
                          "Варлыбаш",
                          "Аутлет Джевахир",
                          "Трабзон Мейдан",
                          "Сера Гёлу",
                          "Аврасья Пазары",
                          "Трабзон Хали",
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
