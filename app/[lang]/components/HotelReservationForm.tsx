"use client";
import { sendInquiry } from "./sendInquiry";
import FormPrivacyNotice from "./FormPrivacyNotice";
import { useEffect, useMemo, useState } from "react";
import { CitiesByCountry, citiesByCountry } from "../data";
import { todayISO, tr } from "./i18n-util";

const countryNames: Record<string, [string, string, string]> = {
  Syria: ["سوريا", "Syria", "Сирия"],
  Russia: ["روسيا", "Russia", "Россия"],
  UAE: ["الإمارات", "United Arab Emirates", "ОАЭ"],
  Egypt: ["مصر", "Egypt", "Египет"],
  Malaysia: ["ماليزيا", "Malaysia", "Малайзия"],
  Thailand: ["تايلاند", "Thailand", "Таиланд"],
  Indonesia: ["إندونيسيا", "Indonesia", "Индонезия"],
  Maldives: ["المالديف", "Maldives", "Мальдивы"],
  Turkey: ["تركيا", "Türkiye", "Турция"],
};

function followingDay(date: string) {
  const day = new Date(date + "T00:00:00Z");
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
}

interface HotelReservationFormProps {
  lang: string;
}

type Lang = "ar" | "en" | "ru";

const HotelReservationForm: React.FC<HotelReservationFormProps> = ({ lang }) => {
  const l = lang as Lang;
  const [formData, setFormData] = useState({
    country: "",
    city: "",
    arrivalDate: "",
    departureDate: "",
    numberOfPeople: "1",
    numberOfChildren: "",
  });
  const [hasChildren, setHasChildren] = useState(false);
  const cities = citiesByCountry[formData.country as keyof CitiesByCountry]?.[l] ?? [];

  // Set today after mount to avoid SSR mismatch
  const [today, setToday] = useState("");
  useEffect(() => {
    const t = todayISO();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(t);
    setFormData((prev) => ({
      ...prev,
      arrivalDate: prev.arrivalDate || t,
      departureDate: prev.departureDate || followingDay(t),
    }));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    if (e.target instanceof HTMLInputElement) {
      const { name, type, value, checked } = e.target;
      if (type === "checkbox") {
        setHasChildren(checked);
        return;
      }
      if (name === "arrivalDate" || name === "departureDate") {
        setFormData((prev) => {
          const next = { ...prev, [name]: value };
          // Suggest one night when check-in moves past the previous check-out.
          if (name === "arrivalDate" && next.departureDate && value >= next.departureDate) {
            next.departureDate = followingDay(value);
          }
          return next;
        });
        return;
      }
      setFormData((prev) => ({ ...prev, [name]: value }));
    } else {
      const { name, value } = e.target;
      if (name === "country") {
        setFormData((prev) => ({ ...prev, country: value, city: "" }));
      } else {
        setFormData((prev) => ({ ...prev, [name]: value }));
      }
    }
  };

  const departureMin = useMemo(
    () => formData.arrivalDate || today,
    [formData.arrivalDate, today]
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) =>
    sendInquiry(event, l, [
      "country", "city", "arrivalDate", "departureDate", "numberOfPeople", "hasChildren", "numberOfChildren",
    ]);

  return (
    <form
      onSubmit={handleSubmit}
      className="card-elegant w-full max-w-md p-6 space-y-4"
    >
      <h2 className="heading-accent text-xl font-bold text-primary">
        {tr(l, "حجز فندق", "Book a Hotel", "Бронирование отеля")}
      </h2>

      {/* Country */}
      <div>
        <label htmlFor="country" className="mb-1 block text-sm font-medium text-slate-700">
          {tr(l, "الدولة", "Country", "Страна")}
        </label>
        <select
          id="country"
          name="country"
          value={formData.country}
          onChange={handleChange}
          className="input-elegant"
          required
        >
          <option value="">
            -- {tr(l, "اختر الدولة", "Select Country", "Выберите страну")} --
          </option>
          {Object.keys(citiesByCountry).map((country) => (
            <option key={country} value={country}>
              {countryNames[country] ? tr(l, ...countryNames[country]) : country}
            </option>
          ))}
        </select>
      </div>

      {/* City */}
      <div>
        <label htmlFor="city" className="mb-1 block text-sm font-medium text-slate-700">
          {tr(l, "المدينة", "City", "Город")}
        </label>
        <select
          id="city"
          name="city"
          value={formData.city}
          onChange={handleChange}
          className="input-elegant"
          required
          disabled={!formData.country}
        >
          <option value="">
            -- {tr(l, "اختر المدينة", "Select City", "Выберите город")} --
          </option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Arrival Date */}
      <div>
        <label htmlFor="arrivalDate" className="mb-1 block text-sm font-medium text-slate-700">
          {tr(l, "تاريخ الوصول", "Date of Arrival", "Дата прибытия")}
        </label>
        <input
          type="date"
          id="arrivalDate"
          lang="en"
          name="arrivalDate"
          min={today}
          value={formData.arrivalDate}
          onChange={handleChange}
          className="input-elegant"
          required
        />
      </div>

      {/* Departure Date */}
      <div>
        <label htmlFor="departureDate" className="mb-1 block text-sm font-medium text-slate-700">
          {tr(l, "تاريخ المغادرة", "Departure Date", "Дата отъезда")}
        </label>
        <input
          type="date"
          id="departureDate"
          lang="en"
          name="departureDate"
          min={departureMin}
          value={formData.departureDate}
          onChange={handleChange}
          className="input-elegant"
          required
        />
      </div>

      {/* Number of People */}
      <div>
        <label htmlFor="numberOfPeople" className="mb-1 block text-sm font-medium text-slate-700">
          {tr(l, "عدد الأشخاص", "Number of People", "Количество людей")}
        </label>
        <input
          id="numberOfPeople"
          type="number"
          name="numberOfPeople"
          value={formData.numberOfPeople}
          onChange={handleChange}
          min={1}
          max={20}
          className="input-elegant"
          lang="en"
          inputMode="numeric"
          required
        />
      </div>

      {/* Checkbox */}
      <label className="choice-label flex items-center gap-2 cursor-pointer select-none">
        <input
          id="hasChildren"
          type="checkbox"
          name="hasChildren"
          checked={hasChildren}
          onChange={handleChange}
          className="h-4 w-4 rounded border-slate-300 text-litePrimary focus:ring-litePrimary"
        />
        <span className="text-sm text-slate-700">
          {tr(l, "هل لديك أطفال؟", "Do you have children?", "У вас есть дети?")}
        </span>
      </label>

      {/* Number of Children */}
      {hasChildren && (
        <div className="animate-fade-in">
          <label htmlFor="numberOfChildren" className="mb-1 block text-sm font-medium text-slate-700">
            {tr(l, "عدد الأطفال", "Number of Children", "Количество детей")}
          </label>
          <input
            id="numberOfChildren"
            type="number"
            name="numberOfChildren"
            value={formData.numberOfChildren}
            onChange={handleChange}
            min={1}
            max={10}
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
      <FormPrivacyNotice lang={lang} />
    </form>
  );
};

export default HotelReservationForm;
