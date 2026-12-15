import Link from "next/link";
import { tr } from "../components/i18n-util";

export default async function AirlineLayout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const href = `/${lang}/Services/airLines`;
  return (
    <div className="airline-profile">
      <Link href={href} className="back-link">
        <span aria-hidden="true">{lang === "ar" ? "→" : "←"}</span>
        {tr(lang, "شركات الطيران", "Airlines", "Авиакомпании")}
      </Link>
      {children}
      <Link className="btn-primary mt-6" href={href + "#flight-form"}>
        {tr(lang, "استفسر عن رحلة طيران", "Ask about a flight", "Узнать о рейсе")}
      </Link>
    </div>
  );
}
