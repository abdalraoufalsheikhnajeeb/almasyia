// app/[lang]/components/Footer.tsx
import { tr } from "./i18n-util";
import Image from "next/image";
import Link from "next/link";
import { Locale } from "../../../i18n-config";
import { getDictionary } from "../../../get-dictionary";

interface LinkProps {
  title: string;
  href: string;
  icon: React.ReactNode;
}

const socialLinks: LinkProps[] = [
  {
    title: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61561523323618&mibextid=ZbWKwL",
    icon: <path fill="currentColor" d="M14 22v-9h3.1l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.3A26 26 0 0 0 15 2c-3.2 0-5.3 2-5.3 5.4v2.1H6.5V13h3.2v9z" />,
  },
  {
    title: "Instagram",
    href: "https://www.instagram.com/alnujoom_almasiya?igsh=Z3duaThqemhtZXpr&utm_source=qr",
    icon: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.3" /><circle cx="17.5" cy="6.6" r="1.2" fill="currentColor" stroke="none" /></g>,
  },
  {
    title: "YouTube",
    href: "https://youtube.com/@alnujoomalmasiya?si=NJz3MMf4d65aRUhV",
    icon: <path fill="currentColor" fillRule="evenodd" d="M12 4.3c-3 0-8 .1-9.2 1.1C1.4 6.5 1 9 1 12s.4 5.5 1.8 6.6C4 19.6 9 19.7 12 19.7s8-.1 9.2-1.1C22.6 17.5 23 15 23 12s-.4-5.5-1.8-6.6C20 4.4 15 4.3 12 4.3Zm-2.2 3.9v7.6l6.5-3.8Z" />,
  },
  {
    title: "Email",
    href: "mailto:farouk@alnujoomalmasiya.com",
    icon: <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="3" /><path d="m3.3 6.7 8.7 6.5 8.7-6.5" /></g>,
  },
];

const SocialLink = ({ title, href, icon }: LinkProps) => (
  <a
    title={title}
    target="_blank"
    href={href}
    rel="noopener noreferrer"
    className="social-link"
    aria-label={title}
  >
    <svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true">{icon}</svg>
  </a>
);

const Footer = async ({ lang }: { lang: Locale }) => {
  const dic = await getDictionary(lang);
  // Keep the displayed year fixed at 2024, as requested by the client.
  const year = 2024;

  return (
    <footer className="mt-12 border-t border-white/40 bg-gradient-to-b from-white/60 to-slate-50/40 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <Image
              src="/images/logo.webp"
              alt="Alnujoom Almasiya"
              width={140}
              height={95}
              quality={70}
              className="h-16 w-auto object-contain"
            />
            <p className="mt-3 max-w-xs text-center text-sm text-slate-600 md:text-start">
              {tr(lang, "النجوم الماسية للسياحة والسفر", "Alnujoom Almasiya Travel & Tourism", "Туристическое агентство Alnujoom Almasiya")}
            </p>
          </div>

          {/* Quick links */}
          <nav
            className="flex flex-col items-center text-sm md:items-start"
            aria-label={tr(lang, "روابط الموقع", "Site links", "Ссылки на страницы")}
          >
            <h3 className="mb-3 text-base font-semibold text-primary">
              <Link href={`/${lang}`}>{dic.Home}</Link>
            </h3>
            <ul className="space-y-1.5">
              <li><Link href={`/${lang}#services`}>{dic.ourServices}</Link></li>
              <li>
                <Link
                  href={`/${lang}/about-us`}
                  className="text-slate-600 transition-colors hover:text-primary"
                >
                  {dic.aboutUs}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/contact`}
                  className="text-slate-600 transition-colors hover:text-primary"
                >
                  {dic.contact_us}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/WorldClock`}
                  className="text-slate-600 transition-colors hover:text-primary"
                >
                  {dic.worldClock}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Follow us */}
          <div className="flex flex-col items-center md:items-end">
            <h3 className="mb-3 text-base font-semibold text-primary">
              {dic?.followUs}
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {socialLinks.map((link) => (
                <SocialLink key={link.href} {...link} title={link.title === "Email" ? tr(lang, "البريد الإلكتروني", "Email", "Электронная почта") : link.title} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 md:flex-row">
          <p>
            &copy; {year} Alnujoom Almasiya. {tr(lang, "جميع الحقوق محفوظة", "All rights reserved.", "Все права защищены.")}
          </p>
          <p>
            {tr(lang, "بإدارة فاروق دكاك", "Managed by Farouk Dakkak", "Руководитель — Фарук Даккак")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
