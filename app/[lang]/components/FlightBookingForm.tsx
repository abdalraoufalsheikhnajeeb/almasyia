"use client";
import { sendInquiry } from "./sendInquiry";
import FormPrivacyNotice from "./FormPrivacyNotice";
import { useEffect, useMemo, useState } from "react";
import { todayISO, tr } from "./i18n-util";

interface FlightBookingFormProps {
  lang: Lang;
}

type Lang = "ar" | "en" | "ru";

const FlightBookingForm: React.FC<FlightBookingFormProps> = ({ lang }) => {

  const [oneWay, setOneWay] = useState(false);
  // Use empty string on first render to avoid SSR/client mismatch from new Date()
  const [formData, setFormData] = useState({
    departure: "",
    arrival: "",
    outboundDate: "",
    returnDate: "",
    numberOfAdults: "1",
    numberOfChildren: "",
    numberOfInfants: "",
    travelClass: "economy",
  });

  // Compute today only on client after mount — avoids SSR/client mismatch from new Date().
  // Intentional mount-only state initialization; the brief cascade is desired.
  const [today, setToday] = useState("");
  useEffect(() => {
    const t = todayISO();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(t);
    setFormData((prev) => ({
      ...prev,
      outboundDate: prev.outboundDate || t,
      returnDate: prev.returnDate || t,
    }));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      // If outbound moves past return, push return forward to match
      if (name === "outboundDate" && next.returnDate && value > next.returnDate) {
        next.returnDate = value;
      }
      return next;
    });
  };

  // Min for return date is the outbound date (or today if outbound not set)
  const returnMin = useMemo(
    () => formData.outboundDate || today,
    [formData.outboundDate, today]
  );

  const samePlace = Boolean(formData.arrival.trim()) &&
    formData.arrival.trim().toLowerCase() === formData.departure.trim().toLowerCase();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (samePlace) {
      event.preventDefault();
      event.currentTarget.querySelector<HTMLInputElement>("#arrival")?.focus();
      return;
    }
    sendInquiry(event, lang, [
      "journeyType", "departure", "arrival", "outboundDate", "returnDate", "numberOfAdults", "numberOfChildren", "numberOfInfants", "travelClass",
    ]);
  };

  return (
    <form id="flight-form" onSubmit={handleSubmit} className="flight-booking card-elegant w-full max-w-3xl p-4 sm:p-5">
      <div className="flight-options">
        <h2 className="text-xl font-bold text-primary sm:text-2xl">
          {tr(lang, "حجز رحلة طيران", "Book a Flight", "Бронирование рейса")}
        </h2>
        <fieldset>
          <legend className="sr-only">{tr(lang, "نوع الرحلة", "Trip type", "Тип перелёта")}</legend>
          {[false, true].map((single) => (
            <label key={String(single)}>
              <input className="sr-only" type="radio" name="journeyType" value={single ? "single" : "return"}
                checked={oneWay === single} onChange={() => setOneWay(single)} />
              <span>{single ? tr(lang, "ذهاب فقط", "One way", "В одну сторону")
                : tr(lang, "ذهاب وعودة", "Round trip", "Туда и обратно")}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-3 sm:gap-x-5">
        {/* Departure */}
        <div>
          <label htmlFor="departure" className="mb-1 block text-sm font-medium text-slate-700">
            {tr(lang, "المغادرة", "From", "Откуда")}
          </label>
          <input
            id="departure"
            type="text"
            name="departure"
            value={formData.departure}
            onChange={handleChange}
            className="input-elegant"
            autoComplete="off"
            placeholder={tr(lang, "مدينة أو مطار", "City or airport", "Город / код")}
            required
          />
        </div>

        {/* Arrival */}
        <div>
          <label htmlFor="arrival" className="mb-1 block text-sm font-medium text-slate-700">
            {tr(lang, "الوصول", "To", "Куда")}
          </label>
          <input
            id="arrival"
            aria-invalid={samePlace || undefined}
            aria-describedby={samePlace ? "arrival-error" : undefined}
            type="text"
            name="arrival"
            value={formData.arrival}
            onChange={handleChange}
            className="input-elegant"
            autoComplete="off"
            placeholder={tr(lang, "مدينة أو مطار", "City or airport", "Город / код")}
            required
          />
        </div>

        {samePlace && (
          <p id="arrival-error" role="alert" className="col-span-2 text-sm font-bold text-rose-700">
            {tr(lang, "اختر مدينة أو مطار وصول مختلفاً عن المغادرة.", "Choose a different arrival city or airport.", "Выберите другой город или аэропорт прибытия.")}
          </p>
        )}
        {/* Outbound Date */}
        <div>
          <label htmlFor="outboundDate" className="mb-1 block text-sm font-medium text-slate-700">
            {tr(lang, "تاريخ الذهاب", "Departure date", "Вылет")}
          </label>
          <input
            type="date"
            id="outboundDate"
            name="outboundDate"
            min={today}
            value={formData.outboundDate}
            onChange={handleChange}
            className="input-elegant"
            lang="en"
            inputMode="numeric"
            required
          />
        </div>

        {oneWay ? (
          <button type="button" className="add-return" onClick={() => setOneWay(false)}>
            {tr(lang, "+ إضافة عودة", "+ Add return", "+ Обратно")}
          </button>
        ) : (
          <div>
            <label htmlFor="returnDate" className="mb-1 block text-sm font-medium text-slate-700">
              {tr(lang, "تاريخ العودة", "Return date", "Возвращение")}
            </label>
            <input
              type="date"
              id="returnDate"
              name="returnDate"
              min={returnMin}
              value={formData.returnDate}
              onChange={handleChange}
              className="input-elegant"
              lang="en"
              inputMode="numeric"
              required
            />
          </div>
        )}
        {/* Number of Adults */}
        <div>
          <label htmlFor="numberOfAdults" className="mb-1 block text-sm font-medium text-slate-700">
            {tr(lang, "البالغون", "Adults", "Взрослые")}
          </label>
          <input
            id="numberOfAdults"
            type="number"
            name="numberOfAdults"
            value={formData.numberOfAdults}
            onChange={handleChange}
            min={1}
            max={9}
            className="input-elegant"
            lang="en"
            inputMode="numeric"
            required
          />
        </div>

        {/* Number of Children */}
        <div>
          <label htmlFor="numberOfChildren" className="mb-1 block text-sm font-medium text-slate-700">
            {tr(lang, "الأطفال", "Children", "Дети")}
          </label>
          <input
            id="numberOfChildren"
            type="number"
            name="numberOfChildren"
            value={formData.numberOfChildren}
            onChange={handleChange}
            min={0}
            max={9}
            className="input-elegant"
            lang="en"
            inputMode="numeric"
          />
        </div>

        {/* Number of Infants */}
        <div>
          <label htmlFor="numberOfInfants" className="mb-1 block text-sm font-medium text-slate-700">
            {tr(lang, "الرضع", "Infants", "Младенцы")}
          </label>
          <input
            id="numberOfInfants"
            type="number"
            name="numberOfInfants"
            value={formData.numberOfInfants}
            onChange={handleChange}
            min={0}
            max={9}
            className="input-elegant"
            lang="en"
            inputMode="numeric"
          />
        </div>

        {/* Travel Class */}
        <div>
          <label htmlFor="travelClass" className="mb-1 block text-sm font-medium text-slate-700">
            {tr(lang, "الدرجة", "Travel class", "Класс")}
          </label>
          <select
            id="travelClass"
            name="travelClass"
            value={formData.travelClass}
            onChange={handleChange}
            className="input-elegant"
          >
            <option value="economy">
              {tr(lang, "سياحية", "Economy", "Эконом")}
            </option>
            <option value="business">
              {tr(lang, "رجال الأعمال", "Business", "Бизнес")}
            </option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex justify-center">
        <button type="submit" className="btn-accent w-full sm:w-auto">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
          {tr(lang, "متابعة عبر واتساب", "Continue on WhatsApp", "Перейти в WhatsApp")}
        </button>
      </div>
      <FormPrivacyNotice lang={lang} compact />
    </form>
  );
};

export default FlightBookingForm;
