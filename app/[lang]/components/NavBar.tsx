"use client";
import SiteSearch from "./SiteSearch";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LocaleSwitcher from "./locale-switcher";
import ThemeToggle from "./ThemeToggle";
import { Locale } from "../../../i18n-config";

type NavLabels = {
  home: string;
  services: string;
  flights: string;
  aboutUs: string;
  worldClock: string;
  contactUs: string;
};

type NavItemProps = {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
  variant?: "desktop" | "mobile";
};

const NavItem = ({
  href,
  label,
  active,
  onClick,
  variant = "desktop",
}: NavItemProps) => {
  if (variant === "mobile") {
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-current={active ? "page" : undefined}
        className={`block w-full rounded-lg px-4 py-3 text-base font-medium transition-colors ${
          active
            ? "bg-litePrimary/10 text-primary"
            : "text-slate-700 hover:bg-slate-50 hover:text-primary"
        }`}
      >
        {label}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`group relative inline-block rounded-md px-3 py-2 text-base xl:text-lg font-medium transition-colors ${
        active ? "text-primary" : "text-slate-600 hover:text-primary"
      }`}
    >
      <span>{label}</span>
      <span
        className={`pointer-events-none absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent transition-transform duration-300 origin-center ${
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />
    </Link>
  );
};

const Navbar = ({ lang, labels }: { lang: Locale; labels: NavLabels }) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [isOpen]);
  const pathName = usePathname() ?? "";

  const isActive = (path: string) => {
    if (path === `/${lang}`) {
      return pathName === `/${lang}` || pathName === `/${lang}/`;
    }
    return pathName === path || pathName.startsWith(path + "/");
  };

  return (
    <nav ref={nav}
      onKeyDown={(event) => {
        if (isOpen && event.key === "Escape" && !event.defaultPrevented) {
          event.preventDefault();
          setIsOpen(false);
          triggerRef.current?.focus();
        }
      }}
      className="fixed top-0 z-50 w-full border-b border-white/40 bg-white/85 backdrop-blur-xl backdrop-saturate-150 shadow-[0_2px_16px_rgba(36,75,107,0.06)]"
      aria-label={lang === "ar" ? "التنقل الرئيسي" : lang === "ru" ? "Основная навигация" : "Primary"}
    >
      {/* ===== Top bar ===== */}
      <div className="mx-auto flex max-w-[1520px] items-center justify-between gap-2 px-3 py-2 sm:px-6 xl:px-[5vw]">
        {/* Logo */}
        <Link
          href={`/${lang}`}
          className="flex-shrink-0"
          onClick={() => setIsOpen(false)}
          aria-label={labels.home + " · Alnujoom Almasiya"}
        >
          <Image
            quality={70}
            className="h-12 w-auto object-contain sm:h-14 lg:h-16"
            fetchPriority="high"
            width={200}
            sizes="(min-width: 768px) 94px, 82px"
            height={136}
            src="/images/logo.webp"
            alt="Alnujoom Almasiya logo"
          />
        </Link>

        {/* Desktop Nav Items */}
        <div className="desktop-links hidden lg:flex lg:items-center lg:gap-1 xl:gap-2">
          <NavItem
            href={`/${lang}`}
            label={labels.home}
            active={isActive(`/${lang}`)}
          />
          <NavItem href={`/${lang}#services`} label={labels.services} active={false} />
          <NavItem
            href={`/${lang}/about-us`}
            label={labels.aboutUs}
            active={isActive(`/${lang}/about-us`)}
          />
          <NavItem
            href={`/${lang}/WorldClock`}
            label={labels.worldClock}
            active={isActive(`/${lang}/WorldClock`)}
          />
          <NavItem
            href={`/${lang}/contact`}
            label={labels.contactUs}
            active={isActive(`/${lang}/contact`)}
          />
        </div>

        {/* Right side: Theme + Locale (always visible) + Burger (mobile) */}
        <div className="nav-tools flex flex-shrink-0 items-center gap-1 sm:gap-2">
          <Link onClick={() => setIsOpen(false)} className="nav-flight hidden sm:inline-flex" href={`/${lang}/Services/airLines`}>
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" aria-hidden="true"><path d="M2.5 19h19v2h-19zm19-9.9a1.5 1.5 0 0 0-1.84-1L15 9.3 8.5 3.2l-2 .5 3.9 6.7-4.7 1.2-1.8-1.4-1.5.4 2.8 4.7 15.3-4.1a1.6 1.6 0 0 0 1-2.1Z"/></svg>
            {labels.flights}
          </Link>
          <SiteSearch lang={lang} onOpen={() => setIsOpen(false)} />
          <ThemeToggle lang={lang} />
          <LocaleSwitcher onSelect={() => setIsOpen(false)} />

          {/* Burger Button (Mobile) */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={lang === "ar" ? (isOpen ? "إغلاق القائمة" : "فتح القائمة") : lang === "ru" ? (isOpen ? "Закрыть меню" : "Открыть меню") : (isOpen ? "Close navigation menu" : "Open navigation menu")}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            className="inline-flex items-center justify-center rounded-lg p-3 text-primary transition-colors hover:bg-slate-100 lg:hidden"
          >
            <svg
              className="h-6 w-6"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  isOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>
      </div>

      {/* ===== Mobile Menu (sibling of inner row — spans full nav width) ===== */}
      {isOpen && (
        <div
          id="mobile-nav"
          className="animate-fade-in max-h-[calc(100dvh-5rem)] overflow-auto w-full border-t border-slate-200/70 bg-white px-4 py-3 shadow-lg lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            <li><NavItem variant="mobile" href={`/${lang}#services`} label={labels.services} active={false} onClick={() => setIsOpen(false)} /></li>
            <li><NavItem variant="mobile" href={`/${lang}/Services/airLines`} label={labels.flights} active={isActive(`/${lang}/Services/airLines`)} onClick={() => setIsOpen(false)} /></li>
            <li>
              <NavItem
                variant="mobile"
                href={`/${lang}`}
                label={labels.home}
                active={isActive(`/${lang}`)}
                onClick={() => setIsOpen(false)}
              />
            </li>
            <li>
              <NavItem
                variant="mobile"
                href={`/${lang}/about-us`}
                label={labels.aboutUs}
                active={isActive(`/${lang}/about-us`)}
                onClick={() => setIsOpen(false)}
              />
            </li>
            <li>
              <NavItem
                variant="mobile"
                href={`/${lang}/WorldClock`}
                label={labels.worldClock}
                active={isActive(`/${lang}/WorldClock`)}
                onClick={() => setIsOpen(false)}
              />
            </li>
            <li>
              <NavItem
                variant="mobile"
                href={`/${lang}/contact`}
                label={labels.contactUs}
                active={isActive(`/${lang}/contact`)}
                onClick={() => setIsOpen(false)}
              />
            </li>
          </ul>

        </div>
      )}
    </nav>
  );
};

export default Navbar;
