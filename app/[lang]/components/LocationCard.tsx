"use client";
import CarouselControls from "./CarouselControls";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { tr } from "./i18n-util";
import "./Slider.css";

interface LocationCardProps {
  lang: string;
  flagSrc: string;
  images: string[];
  googleMapsUrl: string;
  locationName: string;
  locationDetails: string;
  phoneNumber: string;
  addClass: string;
  whatsLink: string;
  findUsLabel?: string;
}

const IconMapPin = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2a8 8 0 0 0-8 8c0 5.4 7 11.5 7.3 11.7a1 1 0 0 0 1.3 0C13 21.5 20 15.4 20 10a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
  </svg>
);

const IconPhone = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M6.62 10.79a15.464 15.464 0 0 0 6.59 6.59l2.2-2.2a1.003 1.003 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.24.2 2.45.57 3.57.11.33.03.7-.24 1.02l-2.21 2.2z" />
  </svg>
);

const LocationCard: React.FC<LocationCardProps> = ({
  lang,
  flagSrc,
  images,
  googleMapsUrl,
  locationName,
  locationDetails,
  phoneNumber,
  whatsLink,
  findUsLabel = "Find Us on Google Maps",
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", direction: lang === "ar" ? "rtl" : "ltr" });

  return (
    <article className="card-elegant overflow-hidden">
      {/* Header: flag + country name */}
      <header className="flex items-center gap-3 border-b border-white/40 bg-gradient-to-r from-litePrimary/10 via-transparent to-accent/10 px-6 py-4">
        <Image
          width={40}
          height={30}
          quality={70}
          src={flagSrc}
          alt=""
          className="flag-icon"
        />
        <h3 className="text-2xl font-bold text-primary">{locationName}</h3>
      </header>

      <div className="grid gap-5 p-3 sm:p-6 lg:grid-cols-5">
        {/* Info side */}
        <div className="flex flex-col gap-3 lg:col-span-2">
          {/* Address */}
          <Link
            target="_blank"
            href={googleMapsUrl}
            rel="noopener noreferrer"
            className="group flex items-start gap-3 rounded-xl border border-white/60 bg-white/70 backdrop-blur p-4 transition-all hover:border-litePrimary/30 hover:bg-white hover:shadow-sm"
          >
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-litePrimary/10 text-litePrimary">
              <IconMapPin className="h-5 w-5" />
            </span>
            <p className="text-sm leading-relaxed text-slate-700 group-hover:text-primary">
              {locationDetails}
            </p>
          </Link>

          {/* Phone */}
          <Link
            href={`tel:${phoneNumber.replace(/\s/g, "")}`}
            aria-label={`${tr(lang, "اتصل", "Call", "Позвонить")} · ${locationName} · ${phoneNumber}`}
            className="group flex items-center gap-3 rounded-xl border border-white/60 bg-white/70 backdrop-blur p-4 transition-all hover:border-litePrimary/30 hover:bg-white hover:shadow-sm"
          >
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <IconPhone className="h-5 w-5" />
            </span>
            <p
              dir="ltr"
              className="text-base font-semibold tabular-nums text-slate-700 group-hover:text-primary"
            >
              {phoneNumber}
            </p>
          </Link>

          <a className="btn-primary justify-center" href={whatsLink} target="_blank" rel="noopener noreferrer">
            {tr(lang, "مراسلة عبر واتساب", "Chat on WhatsApp", "Написать в WhatsApp")}
          </a>
          {/* Google Maps button */}
          <Link
            target="_blank"
            href={googleMapsUrl}
            rel="noopener noreferrer"
            className="flex min-h-11 items-center justify-center gap-2 font-bold text-primary underline underline-offset-4"
          >
            <IconMapPin className="h-5 w-5" />
            {findUsLabel}
          </Link>
        </div>

        {/* Gallery side */}
        <div className="relative self-center lg:col-span-3" dir={lang === "ar" ? "rtl" : "ltr"}>
          <div
            className="embla overflow-hidden rounded-xl"
            ref={emblaRef}
          >
            <div className="embla__container flex">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="embla__slide flex-shrink-0 w-full sm:w-1/2 lg:w-1/2 px-1"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <Image
                      width={600}
                      height={450}
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      quality={70}
                      src={image}
                      alt={`${tr(lang, "مكتب", "Office", "Офис")} · ${locationName} · ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          {images.length > 1 && (
            <CarouselControls lang={lang} api={emblaApi} overlay />
          )}
        </div>
      </div>
    </article>
  );
};

export default LocationCard;
