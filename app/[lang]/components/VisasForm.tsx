"use client";
import { sendInquiry } from "./sendInquiry";
import FormPrivacyNotice from "./FormPrivacyNotice";
import { useState } from "react";
import { tr } from "./i18n-util";

type Lang = "ar" | "en" | "ru";

export function VisaRequestLink({ lang, country }: { lang: Lang; country: string }) {
  return (
    <a className="visa-request" href="#visa-form" onClick={event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const field = document.querySelector<HTMLInputElement>("#requiredVisa");
      if (field) {
        field.value = country;
        field.setCustomValidity("");
      }
    }}>
      {tr(lang, "طلب هذه التأشيرة", "Request this visa", "Запросить эту визу")}
      <span aria-hidden="true">↓</span>
    </a>
  );
}

export default function VisaForm({ lang: l }: { lang: Lang }) {
  const [formData, setFormData] = useState({
    name: "",
    numberOfPeople: "",
    hasChildren: false,
    numberOfChildren: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) =>
    sendInquiry(event, l, [
      "name", "requiredVisa", "numberOfPeople", "hasChildren", "numberOfChildren",
    ]);

  return (
    <div className="flex justify-center mt-12">
      <form id="visa-form" tabIndex={-1}
        onSubmit={handleSubmit}
        className="card-elegant w-full max-w-md p-6 space-y-4"
      >
        <h2 className="heading-accent text-xl font-bold text-primary">
          {tr(l, "طلب تأشيرة", "Apply for a Visa", "Заявка на визу")}
        </h2>

        <div>
          <label htmlFor="visaName" className="mb-1 block text-sm font-medium text-slate-700">
            {tr(l, "الاسم", "Name", "Имя")}
          </label>
          <input
            id="visaName"
            type="text"
            autoComplete="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="input-elegant"
            required
          />
        </div>

        <div>
          <label htmlFor="requiredVisa" className="mb-1 block text-sm font-medium text-slate-700">
            {tr(l, "الفيزا المطلوبة", "Required Visa", "Требуемая виза")}
          </label>
          <input
            id="requiredVisa"
            type="text"
            name="requiredVisa"
            className="input-elegant"
            required
          />
        </div>

        <div>
          <label htmlFor="visaNumberOfPeople" className="mb-1 block text-sm font-medium text-slate-700">
            {tr(l, "عدد الأشخاص", "Number of People", "Количество человек")}
          </label>
          <input
            id="visaNumberOfPeople"
            type="number"
            name="numberOfPeople"
            value={formData.numberOfPeople}
            onChange={handleChange}
            min={1}
            className="input-elegant"
            lang="en"
            inputMode="numeric"
            required
          />
        </div>

        <label className="choice-label flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            name="hasChildren"
            checked={formData.hasChildren}
            onChange={handleChange}
            className="h-4 w-4 rounded border-slate-300 text-litePrimary focus:ring-litePrimary"
          />
          <span className="text-sm text-slate-700">
            {tr(l, "هل لديك أطفال؟", "Do you have children?", "У вас есть дети?")}
          </span>
        </label>

        {formData.hasChildren && (
          <div className="animate-fade-in">
            <label htmlFor="visaNumberOfChildren" className="mb-1 block text-sm font-medium text-slate-700">
              {tr(l, "عدد الأطفال", "Number of Children", "Количество детей")}
            </label>
            <input
              id="visaNumberOfChildren"
              type="number"
              name="numberOfChildren"
              value={formData.numberOfChildren}
              onChange={handleChange}
              min={1}
              className="input-elegant"
              lang="en"
              inputMode="numeric"
              required
            />
          </div>
        )}

        <button type="submit" className="btn-accent w-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
          {tr(l, "متابعة عبر واتساب", "Continue on WhatsApp", "Перейти в WhatsApp")}
        </button>
      <FormPrivacyNotice lang={l} />
      </form>
    </div>
  );
}
