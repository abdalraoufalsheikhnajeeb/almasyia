import Image from "next/image";
import Link from "next/link";
import type { Locale } from "../../../i18n-config";
import { tr } from "./i18n-util";

export default function ServiceIntro({ lang, title, description, photo, children }: {
  lang: Locale;
  title: string;
  description: string;
  photo: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="service-intro">
      <Link href={`/${lang}#services`} className="back-link">
        <span aria-hidden="true">{lang === "ar" ? "→" : "←"}</span>
        {tr(lang, "كل الخدمات", "All services", "Все услуги")}
      </Link>
      <h1>{title}</h1>
      <p>{description}</p>
      <Image src={photo} alt="" width={1280} height={720} quality={75} loading="eager"
        sizes="(min-width: 1280px) 690px, (min-width: 1024px) 55vw, 95vw" />
      {children}
    </div>
  );
}
