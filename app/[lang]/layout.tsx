import { notFound } from "next/navigation";
import { buildPageMetadata } from "./seo";
import type { Metadata, Viewport } from "next";
import { Tajawal } from "next/font/google";
import { i18n, Locale } from "../../i18n-config";
import { getDictionary } from "../../get-dictionary";
import BookingFab from "./components/BookingFab";
import Footer from "./components/Footer";
import Navbar from "./components/NavBar";
import PhoneCall from "./components/PhoneCall";
import Whatsapp from "./components/Whatsapp";
import "./globals.css";
import "./journey.css";
import "./interior.css";
import "./guides.css";
import "./controls.css";

const tajawal = Tajawal({
  subsets: ["latin", "arabic"],
  weight: ["400", "700"],
  display: "swap",
  preload: true,
  variable: "--font-tajawal",
});

const siteUrl = new URL("https://www.alnujoomalmasiya.com");

const homeTitles = {
  ar: "السفر من سوريا إلى جميع أنحاء العالم | النجوم الماسية",
  en: "Travel from Syria to the World | Alnujoom Almasiya",
  ru: "Из Сирии по всему миру | Alnujoom Almasiya",
};
const homeDescriptions = {
  ar: "خطّط للسفر من سوريا إلى جميع أنحاء العالم مع النجوم الماسية. احجز رحلتك وفندقك واستفسر عن التأشيرات والتأمين والبرامج السياحية مع فريقنا في دمشق ودبي.",
  en: "Plan your trip from Syria to destinations worldwide. Book flights and hotels, explore tours and get help with visas and insurance from our teams in Damascus and Dubai.",
  ru: "Планируйте путешествия из Сирии по всему миру. Наши офисы в Дамаске и Дубае помогут с билетами, отелями, турами, визами и страховкой.",
};

function validateLocale(value: string): Locale {
  if (!i18n.locales.some((locale) => locale === value)) notFound();
  return value as Locale;
}

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = validateLocale((await params).lang);
  return {
    ...buildPageMetadata({
      lang,
      path: "",
      imageUrl: "/images/travel/maldives.webp",
      title: homeTitles,
      description: homeDescriptions,
    }),
    icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#316792",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const lang = validateLocale((await params).lang);
  const dictionary = await getDictionary(lang);
  const isArabic = lang === "ar";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${siteUrl.href}#organization`,
    name: "Alnujoom Almasiya",
    alternateName: "النجوم الماسية",
    url: siteUrl.href,
    logo: new URL("/images/logo.webp", siteUrl).href,
    image: new URL("/images/travel/maldives.webp", siteUrl).href,
    description: homeDescriptions[lang],
    founder: { "@type": "Person", name: "Farouk Dakkak", alternateName: ["Farrouk Dakkak", "فاروق دكاك"] },
    areaServed: ["Dubai", "Damascus", "UAE", "Syria"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+971545866066",
        contactType: "customer support",
        areaServed: ["Dubai", "UAE"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+963950026610",
        contactType: "customer support",
        areaServed: ["Damascus", "Syria"],
      },
    ],
    sameAs: [
      "https://www.facebook.com/profile.php?id=61561523323618&mibextid=ZbWKwL",
      "https://www.instagram.com/alnujoom_almasiya?igsh=Z3duaThqemhtZXpr&utm_source=qr",
      "https://youtube.com/@alnujoomalmasiya?si=NJz3MMf4d65aRUhV",
    ],
  };

  const skipLabel =
    lang === "ar"
      ? "تخطي إلى المحتوى الرئيسي"
      : lang === "ru"
      ? "Перейти к основному содержимому"
      : "Skip to main content";

  // Inline theme-init script: runs synchronously BEFORE first paint so the
  // user never sees a flash of the wrong theme. Reads the user's saved
  // preference from localStorage, otherwise follows the OS setting.
  const themeInitScript = `(function(){try{var s=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='dark'||(!s&&m)||s==='system'&&m){document.documentElement.classList.add('dark')}}catch(e){}})();`;

  return (
    <html lang={lang} dir={isArabic ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <script
          // Runs before React hydrates — prevents flash of wrong theme
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body
        dir={isArabic ? "rtl" : "ltr"}
        className={`overflow-x-hidden pb-24 sm:pb-0 ${tajawal.className} ${tajawal.variable}`}
      >
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        {/* Skip link — visible only when focused via keyboard */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-accent"
        >
          {skipLabel}
        </a>
        <Navbar
          lang={lang}
          labels={{
            home: dictionary.Home,
            services: dictionary.ourServices,
            flights: dictionary.bookFlight,
            aboutUs: dictionary.aboutUs,
            worldClock: dictionary.worldClock,
            contactUs: dictionary.contact_us,
          }}
        />
        <aside aria-label={lang === "ar" ? "التواصل والحجز" : lang === "ru" ? "Связь и бронирование" : "Contact and booking"}>
          <Whatsapp lang={lang} />
          <PhoneCall lang={lang} />
          <BookingFab lang={lang} label={dictionary.bookFlight} />
        </aside>
        <main id="main-content" tabIndex={-1} className="pt-16 sm:pt-[72px] lg:pt-20 min-h-[60vh]">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
