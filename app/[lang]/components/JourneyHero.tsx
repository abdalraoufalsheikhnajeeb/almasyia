"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "../../../i18n-config";
import { tr } from "./i18n-util";

const scenes = [
  { id: "maldives", ar: "جزر المالديف", en: "Maldives", ru: "Мальдивы" },
  { id: "turkey", ar: "كابادوكيا، تركيا", en: "Cappadocia, Türkiye", ru: "Каппадокия, Турция" },
  { id: "georgia", ar: "جبال القوقاز، جورجيا", en: "Caucasus, Georgia", ru: "Кавказ, Грузия" },
];

export default function JourneyHero({ lang, hotel, flights, services }: {
  lang: Locale;
  hotel: string;
  flights: string;
  services: string;
}) {
  const [index, setIndex] = useState(0);
  const scene = scenes[index];
  return (
    <section className="journey" aria-labelledby="journey-title">
      <div className="journey-view" aria-hidden="true">
        <picture key={scene.id}>
          <source media="(max-width: 767px)" srcSet={`/images/travel/960/${scene.id}.webp`} />
          <Image src={`/images/travel/${scene.id}.webp`} alt="" fill sizes="100vw"
            quality={80} loading="eager" fetchPriority="high" />
        </picture>
      </div>
      <div className="journey-inner">
        <div className="journey-copy">
          <div className="journey-brand">
            <svg width="54" height="16" viewBox="0 0 54 16" fill="currentColor" aria-hidden="true">
              <path d="M0 7.5h39v1H0zM46 0q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8Z"/>
            </svg>
            {tr(lang, "النجوم الماسية للسياحة والسفر", "Alnujoom Almasiya Travel", "Alnujoom Almasiya")}
          </div>
          <h1 id="journey-title">
            {tr(lang, "من سوريا", "From Syria", "Из Сирии")}{" "}
            <span>{tr(lang, "إلى كلّ العالم", "to the world", "по всему миру")}</span>
          </h1>
          <p>{tr(lang,
            "اختر وجهتك، وفريقنا في دمشق ودبي يساعدك في حجز الطيران والفنادق وترتيب التأشيرات وبرنامج الرحلة.",
            "Choose a destination. Our teams in Damascus and Dubai can help with flights, hotels, visas and your itinerary.",
            "Выберите направление. Наши команды в Дамаске и Дубае помогут с билетами, отелями, визами и маршрутом."
          )}</p>
          <div className="journey-actions">
            <Link href={`/${lang}/Services/hotelsReservation`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <path d="M2 19v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6M2 16h20M4 11V5h16v6M7 11V8h4v3m2 0V8h4v3" />
              </svg>
              {hotel}
            </Link>
            <Link href={`/${lang}/Services/airLines`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <path d="M2 21h20M4 16l-2-5 2-.5L6 12l4-1-4-7 2-.5 7 6 5-1.4a1.7 1.7 0 0 1 .9 3.3Z"/>
              </svg>
              {flights}
            </Link>
          </div>
          <a href="#services" className="journey-more">{services}<span aria-hidden="true">↓</span></a>
        </div>
        <div className="journey-strip">
          <div className="scene-choices">
            {scenes.map((item, i) => (
              <button key={item.id} type="button" aria-label={item[lang]} aria-pressed={i === index}
                onClick={() => setIndex(i)}>
                <Image src={`/images/travel/${item.id}.webp`} alt="" fill sizes="88px" quality={60} />
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <Link className="scene-link" href={`/${lang}/countries/${scene.id}`}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              {scene[lang]} <span aria-hidden="true">{lang === "ar" ? "↖" : "↗"}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
