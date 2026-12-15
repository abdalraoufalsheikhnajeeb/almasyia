import Image from "next/image";
import { ReactNode } from "react";
import { type Locale } from "../../../i18n-config";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  badge?: string;
  lang: Locale;
  children?: ReactNode;
  /** Optional background image url (relative to /public). If omitted a gradient is used. */
  bgImage?: string;
};

/**
 * Glassy page header for inner pages.
 * - Dark gradient + optional bg image
 * - Glass content card with breadcrumb / badge / title / subtitle
 */
export default function PageHeader({
  title,
  subtitle,
  badge,
  lang,
  children,
  bgImage,
}: PageHeaderProps) {
  const isRTL = lang === "ar";

  return (
    <section className="interior-hero relative isolate w-full overflow-hidden">
      <Image src={bgImage ?? "/images/travel/flight.webp"} alt="" fill sizes="100vw"
        loading="eager" className="absolute inset-0 -z-20 object-cover" />
      <div className="mx-auto max-w-7xl px-6 pt-12 pb-24 lg:px-14 lg:pt-20 lg:pb-32">
        <div className="flex flex-col gap-4" dir={isRTL ? "rtl" : "ltr"}>
          {badge && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {badge}
            </span>
          )}
          <h1 className="text-3xl font-bold leading-tight text-white drop-shadow-md sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="max-w-2xl text-base leading-relaxed text-white/90 drop-shadow sm:text-lg">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
