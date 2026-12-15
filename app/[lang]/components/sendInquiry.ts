import type { FormEvent } from "react";
import { tr } from "./i18n-util";

// Include only the fields explicitly requested by each form. The customer sees
// the same translated labels and choices in the WhatsApp draft as on screen.
export function sendInquiry(event: FormEvent<HTMLFormElement>, lang: string, names: string[]) {
  event.preventDefault();
  const form = event.currentTarget;
  const title = form.querySelector("h2, h3")?.textContent?.trim();
  const lines = [`*${title}*`, ""];
  for (const name of names) {
    const field = form.querySelector<HTMLInputElement | HTMLSelectElement>(
      `[name="${name}"]:not(:disabled):not([type=radio]), [name="${name}"][type=radio]:checked`
    );
    if (!field) continue;
    let label = field.labels?.[0]?.textContent?.trim();
    let value = field.value.trim();
    if (field instanceof HTMLSelectElement) {
      value = field.selectedOptions[0]?.textContent?.trim() || value;
    } else if (field.type === "radio") {
      value = label || value;
      label = field.closest("fieldset")?.querySelector("legend")?.textContent?.trim();
    } else if (field.type === "checkbox") {
      value = field.checked ? tr(lang, "نعم", "Yes", "Да") : tr(lang, "لا", "No", "Нет");
    }
    if (!value && field.required) {
      field.setCustomValidity(tr(lang, "اكتب قيمة لهذا الحقل", "Please enter a value", "Заполните это поле"));
      field.addEventListener("input", () => field.setCustomValidity(""), { once: true });
      field.reportValidity();
      return;
    }
    if (value) lines.push(`*${label || name}* — ${value}`);
  }
  const url = new URL("https://wa.me/971545866066");
  url.searchParams.set("text", lines.join("\n"));
  window.open(url.href, "_blank", "noopener,noreferrer");
}
