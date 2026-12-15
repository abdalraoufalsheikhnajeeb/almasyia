import Image from "next/image";
import type { Metadata } from "next";
import { Locale } from "../../../../i18n-config";
import { getDictionary } from "../../../../get-dictionary";
import { timeZones } from "../../data";
import { buildPageMetadata, SITE_URL } from "../../seo";
import { PAGES_SEO } from "../../seo-data";
import ClockTicker from "./ClockTicker";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata({
    lang: lang as Locale,
    path: "/WorldClock",
    title: PAGES_SEO.worldClock.title,
    description: PAGES_SEO.worldClock.description,
  });
}

export default async function WorldClock({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dic = await getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: PAGES_SEO.worldClock.title[locale],
    description: PAGES_SEO.worldClock.description[locale],
    url: `${SITE_URL}/${lang}/WorldClock`,
  };

  return (
    <div className="container mx-auto px-4 lg:px-16 py-8">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="mb-8 text-center text-3xl font-bold text-primary lg:text-5xl">{dic.worldClock}</h1>
      <section className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {timeZones.map((zone) => (
          <article
            key={zone.nameEN}
            className="clock-tile card-elegant flex min-w-0 flex-col items-start gap-2 p-4"
          >
            <Image className="flag-icon" src={`/images/flags/${zone.flag}.svg`} alt="" width={32} height={24} />
            <h2 className="text-base font-semibold text-primary">
              {locale === "en"
                ? zone.nameEN
                : locale === "ar"
                ? zone.nameAR
                : zone.nameRU}
            </h2>
            <div
              className="mt-auto text-xl font-bold tracking-tight text-litePrimary tabular-nums sm:text-2xl"
              dir="ltr"
            >
              <ClockTicker tz={zone.tz} lang={locale} />
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
