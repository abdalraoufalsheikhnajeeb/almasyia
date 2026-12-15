import Image from "next/image";
import Link from "next/link";
import type { Locale } from "../../../i18n-config";
import { buildBreadcrumbJsonLd, SITE_URL } from "../seo";
import { tr } from "./i18n-util";

type Entry = {
  nameAR?: string;
  nameEN?: string;
  nameRU?: string;
  descriptionAR?: string;
  descriptionEN?: string;
  descriptionRU?: string;
  url?: string;
  src?: string;
};

function localize(item: Entry, lang: Locale) {
  const title = tr(lang, item.nameAR ?? "", item.nameEN ?? "", item.nameRU ?? "") || item.nameEN || item.nameAR;
  const text = tr(lang, item.descriptionAR ?? "", item.descriptionEN ?? "", item.descriptionRU ?? "");
  return { title: title?.trim().replace(/:$/, ""), text: text.trim() };
}

export function TravelCover({ lang, slug, title, program = false }: {
  lang: Locale;
  slug: string;
  title: string;
  program?: boolean;
}) {
  const category = program ? tr(lang, "البرامج السياحية", "Tour itineraries", "Программы туров")
    : tr(lang, "الوجهات السياحية", "Destinations", "Направления");
  const parent = `/${lang}/Services/${program ? "tourismProgarams" : "tours"}`;
  const breadcrumbs = buildBreadcrumbJsonLd([
    { name: tr(lang, "الرئيسية", "Home", "Главная"), url: SITE_URL + "/" + lang },
    { name: category, url: SITE_URL + parent },
    { name: title, url: `${SITE_URL}/${lang}/${program ? "tourismprogarams" : "countries"}/${slug}` },
  ]);
  return (
    <header className="travel-cover">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <Image src={`/images/travel/${slug}.webp`} alt="" fill sizes="(min-width: 1280px) 1180px, 100vw"
        loading="eager" fetchPriority="high" quality={80} />
      <Link href={parent} className="back-link">
        <span aria-hidden="true">{lang === "ar" ? "→" : "←"}</span>{category}
      </Link>
      <h1>{title}</h1>
      <div className="flex flex-wrap gap-3">
        {slug !== "russia" && (
          <Link className="btn-glass" href={`/${lang}/${program ? "countries" : "tourismprogarams"}/${slug}`}>
            {program ? tr(lang, "دليل الوجهة", "Travel guide", "Путеводитель") : tr(lang, "برامج الرحلات", "Itineraries", "Программы туров")}
          </Link>
        )}
        <Link className="btn-accent" href={`/${lang}/contact`}>{tr(lang, "استفسر عن رحلة", "Ask about a trip", "Узнать о поездке")}</Link>
      </div>
    </header>
  );
}

export function Places({ entries, lang }: { entries: Entry[]; lang: Locale }) {
  const items = entries.map(item => ({ ...localize(item, lang), src: item.src, url: item.url }));
  return (
    <div className="place-list">
      {items.map(({ title, text, src, url }, index) => {
        if (!text && !src && !url) return title && <h2 className="guide-heading" key={index}>{title}</h2>;
        return (
          <article key={index} className="place-item">
            <div>
              {title && <h2>{title}</h2>}
              {text && <p>{text}</p>}
              {url && /^https?:\/\//i.test(url) && (
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {tr(lang, "زيارة الموقع", "Visit website", "Открыть сайт")} ↗
                </a>
              )}
            </div>
            {src && <Image src={src} width={500} height={300} quality={70}
              sizes="(min-width: 1024px) 360px, (min-width: 768px) 34vw, 95vw" alt={title || ""} />}
          </article>
        );
      })}
    </div>
  );
}

export function Itinerary({ entries, lang }: { entries: Entry[]; lang: Locale }) {
  const items = entries.map(item => localize(item, lang));
  const links = items.map((item, index) => ({ ...item, index }))
    .filter(({ text, index }) => !text && items[index + 1]?.text);
  return (
    <div className="itinerary">
      <div className="visa-links">
        {links.map(({ index, title }) => <a key={index} href={`#plan-${index}`}>{title}</a>)}
      </div>
      {items.map(({ title, text }, index) => {
        if (text) return (
          <article key={index} className="itinerary-day">
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        );
        const isHeading = items[index + 1]?.text || /suggested/i.test(entries[index].nameEN ?? "");
        return isHeading
          ? <h2 className="guide-heading" id={`plan-${index}`} key={index}>{title}</h2>
          : <p className="itinerary-note" key={index}>{title}</p>;
      })}
    </div>
  );
}
