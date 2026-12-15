import Image from "next/image";
import type { Locale } from "../../../i18n-config";
import { tr } from "./i18n-util";

export function AirlineHeading({ title, src }: { title: string; src: string }) {
  return (
    <header className="airline-heading">
      <div className="airline-logo">
        <Image src={src} width={280} height={130} sizes="210px" alt="" loading="eager" />
      </div>
      <h1>{title}</h1>
    </header>
  );
}

export function AgencyContact({ lang }: { lang: Locale }) {
  return (
    <p className="agency-contact">
      {tr(lang, "للحجز والاستفسار، اتصل بمكتب النجوم الماسية في دبي",
        "For bookings and enquiries, call the Alnujoom Almasiya office in Dubai",
        "По вопросам бронирования звоните в офис Alnujoom Almasiya в Дубае")}
      {" "}<a href="tel:+971545866066" dir="ltr">+971 54 586 6066</a>
    </p>
  );
}

export function AirlineWebsite({ lang, href }: { lang: Locale; href: string }) {
  return (
    <tr>
      <th scope="row">{tr(lang, "موقع الشركة", "Airline website", "Сайт авиакомпании")}</th>
      <td>
        <a dir="ltr" href={href} target="_blank" rel="noopener noreferrer">
          {new URL(href).hostname.replace(/^www\./, "")} <span aria-hidden="true">↗</span>
        </a>
      </td>
    </tr>
  );
}
