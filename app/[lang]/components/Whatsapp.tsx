"use client";
import IconWhatsapp from "./IconWhatsapp";
import Link from "next/link";
import { useState, useRef, useId } from "react";
import { usePopoverDismiss } from "./usePopoverDismiss";
import Image from "next/image";
import { tr } from "./i18n-util";

export default function Whatsapp({ lang }: { lang: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  usePopoverDismiss({ open: isOpen, setOpen: setIsOpen, containerRef: dropdownRef, triggerRef });

  return (
    <div
      ref={dropdownRef}
      className="fixed bottom-5 end-5 z-50 flex flex-col-reverse items-end gap-3"
    >
      {/* Modern FAB toggle */}
      <span className="fab-modern-wrap">
        <button
          ref={triggerRef}
          type="button"
          aria-controls={isOpen ? panelId : undefined}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={tr(lang, "خيارات التواصل عبر واتساب", "Open WhatsApp contact options", "Варианты связи через WhatsApp")}
          aria-expanded={isOpen}
          className="fab-modern fab-whatsapp"
        >
          <IconWhatsapp className="w-6 h-6 lg:w-7 lg:h-7" />
          {!isOpen && <span className="fab-badge" aria-hidden="true" />}
        </button>
      </span>

      {/* Country options */}
      {isOpen && (
        <div id={panelId} className="animate-fade-in flex flex-col gap-2 glass-strong p-2 rounded-2xl shadow-lg">
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href="https://wa.me/971545866066"
            aria-label={tr(lang, "واتساب الإمارات", "WhatsApp UAE", "WhatsApp ОАЭ") + " +971 54 586 6066"}
            className="flex min-h-11 items-center gap-2 px-3 py-2 rounded-xl menu-option transition-colors"
          >
            <Image
              quality={75}
              width={32}
              height={24}
              className="flag-icon"
              alt=""
              src="/images/flags/ae.svg"
            />
            <span dir="ltr" className="text-sm font-medium tabular-nums">
              +971 54 586 6066
            </span>
          </Link>
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href="https://wa.me/963950026610"
            aria-label={tr(lang, "واتساب سوريا", "WhatsApp Syria", "WhatsApp Сирия") + " +963 950 026 610"}
            className="flex min-h-11 items-center gap-2 px-3 py-2 rounded-xl menu-option transition-colors"
          >
            <Image
              quality={75}
              width={32}
              height={24}
              className="flag-icon"
              alt=""
              src="/images/flags/sy.svg"
            />
            <span dir="ltr" className="text-sm font-medium tabular-nums">
              +963 950 026 610
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
