"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Locale } from "../../../i18n-config";
import { tr } from "./i18n-util";

type Entry = Record<Locale, string> & { href: string; aliases: string };

function normalize(text: string) {
  return text.toLowerCase().replace(/[أإآ]/g, "ا").replace(/[ة]/g, "ه")
    .replace(/[ـً-ْ]/g, "").replace(/ё/g, "е").trim();
}

function Magnifier() {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" /></svg>;
}

export default function SiteSearch({ lang, onOpen }: { lang: Locale; onOpen: () => void }) {
  const panel = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<Entry[]>([]);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const title = tr(lang, "البحث في الموقع", "Search the site", "Поиск по сайту");
  async function load() {
    if (items.length || loading) return;
    setLoading(true);
    setFailed(false);
    try {
      const result = await fetch("/search-index.json");
      if (!result.ok) throw Error();
      setItems(await result.json());
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  const words = normalize(query).split(/\s+/).filter(Boolean);
  const results = items.filter(item => {
    if (!words.length) return item.href.startsWith("/Services/");
    const text = normalize([item.ar, item.en, item.ru, item.aliases].join(" "));
    return words.every(word => text.includes(word));
  });
  if (words.length) {
    // A destination name should come before services that mention it as a keyword.
    const score = (item: Entry) => {
      const names = normalize([item.ar, item.en, item.ru].join(" "));
      return words.filter(word => names.includes(word)).length;
    };
    results.sort((a, b) => score(b) - score(a));
  }
  const close = () => panel.current?.close();
  return (
    <>
      <button type="button" className="search-trigger" aria-label={title} aria-haspopup="dialog" title={title}
        onClick={() => {
          onOpen();
          panel.current?.showModal();
          input.current?.focus();
          void load();
        }}>
        <Magnifier />
      </button>
      <dialog ref={panel} className="site-search" aria-label={title}
        onClose={() => { setQuery(""); list.current?.scrollTo(0, 0); }}
        onClick={event => { if (event.target === panel.current) close(); }}
        onKeyDown={event => {
          if (event.key === "Escape") { event.preventDefault(); close(); return; }
          if (event.nativeEvent.isComposing) return;
          const links = Array.from(list.current?.querySelectorAll("a") ?? []);
          const index = links.findIndex(link => link === event.target);
          if (event.target === input.current && event.key === "Enter") {
            event.preventDefault();
            if (results.length) links[0]?.click();
          } else if (index >= 0 || event.target === input.current) {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              const next = index + (event.key === "ArrowDown" ? 1 : -1);
              (links[next] ?? input.current)?.focus();
            }
          }
        }}>
        <div className="search-inner">
          <div className="search-line">
            <Magnifier />
            <input ref={input} aria-label={title} type="search" autoComplete="off" maxLength={100} value={query}
              placeholder={tr(lang, "ابحث هنا…", "Search…", "Поиск…")}
              onChange={event => { setQuery(event.target.value); list.current?.scrollTo(0, 0); }} />
            <button type="button" className="search-close" onClick={close} aria-label={tr(lang, "إغلاق", "Close", "Закрыть")}>
              <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <p role="status">
            {failed ? tr(lang, "تعذّر تحميل البحث", "Search unavailable", "Поиск недоступен")
              : loading ? tr(lang, "جارٍ التحميل…", "Loading…", "Загрузка…")
              : !words.length ? tr(lang, "الخدمات", "Services", "Услуги")
              : results.length ? tr(lang, "نتائج البحث", "Results", "Результаты") + " · " + results.length
              : tr(lang, "لا توجد نتائج. جرّب كلمة أخرى أو تواصل معنا.", "No results. Try another word or contact us.", "Ничего не найдено. Измените запрос или свяжитесь с нами.")}
          </p>
          {failed && <button className="btn-primary m-4" type="button" onClick={load}>{tr(lang, "إعادة المحاولة", "Retry", "Повторить")}</button>}
          <div ref={list} className="search-results">
            {results.map(item => (
              <Link key={item.href} href={`/${lang}${item.href}`} prefetch={false} onClick={close}>
                {item[lang]}
                <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
                  <path d="M3 12h17m-7-7 7 7-7 7"/>
                </svg>
              </Link>
            ))}
            {!failed && !loading && !results.length && words.length > 0 && (
              <Link href={`/${lang}/contact`} onClick={close}>{tr(lang, "تواصل معنا", "Contact us", "Связаться с нами")}</Link>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
