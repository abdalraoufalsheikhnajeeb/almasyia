"use client";

import type { ImageLoaderProps } from "next/image";

// Served from public so image availability does not depend on a transformation quota.
export default function staticImage({ src, width }: ImageLoaderProps) {
  if (src === "/images/logo.webp" && width <= 256) return "/images/logo-256.webp";
  if (src.startsWith("/images/travel/")) {
    const variant = [192, 480, 960].find(size => width <= size);
    if (variant) return src.replace("/travel/", `/travel/${variant}/`);
  }
  return src;
}
