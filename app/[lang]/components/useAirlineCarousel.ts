"use client";

import { useMemo } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

export function useAirlineCarousel(lang: string) {
  const autoplay = useMemo(() => Autoplay({
    delay: 4200,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
    breakpoints: {
      "(prefers-reduced-motion: reduce)": { active: false },
    },
  }), []);
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start", direction: lang === "ar" ? "rtl" : "ltr" }, [autoplay]);

  return { emblaRef };
}
