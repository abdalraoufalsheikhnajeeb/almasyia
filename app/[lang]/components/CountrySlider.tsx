"use client";
import CarouselControls from "./CarouselControls";
import AnTitle from "./AnTitle.tsx";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import "./Slider.css";
import Link from "next/link";
import { useState } from "react";
import { tr } from "./i18n-util";

type CountryCard = {
  id: number;
  src: string;
  titleen: string;
  titlear: string;
  titleru: string;
  route: string;
};

type CountrySliderProps = {
  dic: { currLang: string; learnMore: string };
  data: CountryCard[];
  title: string;
  subtitle?: string;
};

const CountrySlider = ({ dic, data, title, subtitle }: CountrySliderProps) => {
  const [showAll, setShowAll] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", direction: dic.currLang === "ar" ? "rtl" : "ltr", active: !showAll });


  const isRTL = dic.currLang === "ar";

  return (
    <section dir={isRTL ? "rtl" : "ltr"} className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-14">
      <AnTitle title={title} />
      {subtitle && (
        <p dir={isRTL ? "rtl" : "ltr"} className="-mt-4 mb-6 text-center text-base text-slate-600 lg:text-lg">
          {subtitle}
        </p>
      )}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <button type="button" className="btn-primary min-h-11" aria-pressed={showAll} onClick={() => setShowAll(!showAll)}>
          {showAll ? tr(dic.currLang, "عرض الشرائح", "Slideshow", "Слайды") : tr(dic.currLang, "عرض الكل", "View all", "Показать все")}
        </button>
        {!showAll && <CarouselControls api={emblaApi} lang={dic.currLang} />}
      </div>
      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className={showAll ? "embla__container flex flex-wrap" : "embla__container flex"}>
          {data.map((card, index) => {
            const cardTitle =
              dic.currLang === "ar"
                ? card.titlear
                : dic.currLang === "ru"
                ? card.titleru
                : card.titleen;

            return (
              <div
                key={card.id}
                className="embla__slide flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 p-2"
              >
                <Link
                  href={`/${dic.currLang}${card.route.toLowerCase()}`}
                  className="group block h-full"
                >
                  <article className="card-elegant flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        loading={index === 0 ? "eager" : "lazy"}
                        quality={70}
                        width={500}
                        height={300}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src={card.src}
                        alt=""
                      />
                    </div>
                    <div
                      dir={isRTL ? "rtl" : "ltr"}
                      className="flex flex-1 flex-col justify-between gap-3 p-4"
                    >
                      <h3 className="text-base font-bold leading-snug text-primary lg:text-lg">
                        {cardTitle}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-transform duration-300 ${
                          isRTL
                            ? "group-hover:-translate-x-1"
                            : "group-hover:translate-x-1"
                        }`}
                      >
                        {dic.learnMore}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className={`h-4 w-4 ${isRTL ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        >
                          <path d="M13.293 5.293a1 1 0 0 1 1.414 0l6 6a1 1 0 0 1 0 1.414l-6 6a1 1 0 0 1-1.414-1.414L17.586 13H4a1 1 0 1 1 0-2h13.586l-4.293-4.293a1 1 0 0 1 0-1.414z" />
                        </svg>
                      </span>
                    </div>
                  </article>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CountrySlider;
