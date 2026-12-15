import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "../../get-dictionary";
import { Locale } from "../../i18n-config";
import JourneyHero from "./components/JourneyHero";
import Locations from "./components/Locations";
import Testimonials from "./components/Testimonials";
import { ourServecis } from "./data";
import { SITE_URL } from "./seo";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Locale;
  const dic = await getDictionary(lang);
  const services = ourServecis.map(card => ({
    ...card,
    title: card[`title${lang}`],
    href: `/${lang}/Services/${card.route}`,
  }));
  const catalog = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: dic.ourServices,
    itemListElement: services.map(({ title, href }, i) => ({
      "@type": "ListItem", position: i + 1, name: title, url: SITE_URL + href,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(catalog).replace(/</g, "\\u003c") }} />
      <JourneyHero lang={lang} hotel={dic.heroCtaBook} flights={dic.bookFlight} services={dic.heroCtaServices} />
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <section id="services" className="service-catalog">
          <h2>{dic.ourServices}</h2>
          <div className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
            {services.map(({ id, title, src, href }) => (
              <Link href={href} key={id} className="service-tile">
                <Image src={src} alt="" fill sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, 48vw" quality={70} />
                <h3>{title}</h3>
                <span aria-hidden="true">{lang === "ar" ? "↖" : "↗"}</span>
              </Link>
            ))}
          </div>
        </section>
        <Testimonials lang={lang} />
        <Locations params={{ lang }} />
      </div>
    </>
  );
}
