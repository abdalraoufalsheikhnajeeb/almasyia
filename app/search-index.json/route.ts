import { agents, partners, countries, tourismProgarams, ourServecis, visas } from "../[lang]/data";
import { AIRLINES_SEO, COUNTRIES_SEO, TOURISM_PROGRAMS_SEO, PAGES_SEO } from "../[lang]/seo-data";
import type { Locale } from "../../i18n-config";

export const dynamic = "force-static";

const keywords: Record<string, string> = {
  airLines: "حجز تذاكر رحلات سوريا دمشق دبي flights tickets damascus dubai syria рейсы дамаск дубай сирия",
  hotelsReservation: "فندق فنادق حجز hotels отель гостиницы",
  visas: "فيزا تأشيرة visa виза " + visas.map(v => [v.countryAR, v.countryEN, v.countryRU].join(" ")).join(" "),
  taxis: "تاكسي تكسي سيارة transfer такси",
  "papers-Delivery": "أوراق شحن دمشق دبي courier",
  tourismProgarams: "برامج رحلات عروض packages туры",
  tours: "دليل وجهات سياحة tours destinations страны",
  uae: "دبي أبوظبي أبو ظبي dubai abu dhabi дубай",
  indonesia: "بالي bali бали",
  turkey: "إسطنبول أنطاليا كابادوكيا istanbul antalya cappadocia türkiye стамбул",
  egypt: "القاهرة cairo каир",
  georgia: "تبليسي باتومي tbilisi тбилиси",
  malaysia: "كوالالمبور kuala lumpur",
  russia: "موسكو moscow москва",
  thailand: "بانكوك بوكيت bangkok phuket бангкок",
};

function entry(href: string, title: Record<Locale, string>, aliases = "") {
  const name = (lang: Locale) => title[lang].split("|")[0].trim();
  return { href, ar: name("ar"), en: name("en"), ru: name("ru"), aliases };
}

export function GET() {
  const destinations = [...countries, ...tourismProgarams].map(({ route }) => {
    const href = route.toLowerCase();
    const slug = href.split("/")[2];
    const data = href.startsWith("/countries/") ? COUNTRIES_SEO : TOURISM_PROGRAMS_SEO;
    return entry(href, data[slug].title, keywords[slug]);
  });
  return Response.json([
    ...ourServecis.map(item => entry("/Services/" + item.route, {
      ar: item.titlear, en: item.titleen, ru: item.titleru,
    }, keywords[item.route])),
    ...destinations,
    ...[...agents, ...partners].map(({ route }) =>
      entry("/airLinesBrief/" + route, AIRLINES_SEO[route].title, route)),
    entry("/contact", PAGES_SEO.contact.title, "هاتف عنوان واتساب تواصل فروع whatsapp offices phone контакты"),
    entry("/WorldClock", PAGES_SEO.worldClock.title, "توقيت الوقت time время"),
    entry("/about-us", PAGES_SEO.about.title),
    entry("", { ar: "الصفحة الرئيسية", en: "Home", ru: "Главная" }),
  ]);
}
