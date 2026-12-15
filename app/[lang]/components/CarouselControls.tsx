"use client";

import type { UseEmblaCarouselType } from "embla-carousel-react";
import { tr } from "./i18n-util";

type Props = {
  api: UseEmblaCarouselType[1];
  lang: string;
  overlay?: boolean;
};

export default function CarouselControls({ api, lang, overlay }: Props) {
  const previous = tr(lang, "الصورة السابقة", "Previous slide", "Предыдущее фото");
  const next = tr(lang, "الصورة التالية", "Next slide", "Следующее фото");
  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className={overlay ? "slide-controls over-photo" : "slide-controls"}>
      <button type="button" className="slide-prev" onClick={() => api?.scrollPrev()}
        disabled={!api} aria-label={previous} title={previous}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
      </button>
      <button type="button" className="slide-next" onClick={() => api?.scrollNext()}
        disabled={!api} aria-label={next} title={next}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
      </button>
    </div>
  );
}
