"use client";

import { useState } from "react";

const countries = [
  "Bangladesh",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Singapore",
  "United Arab Emirates",
  "Saudi Arabia",
  "Germany",
  "France",
  "Netherlands",
  "Sweden",
  "Norway",
  "Japan",
  "South Korea",
  "India",
  "Malaysia",
  "Indonesia",
  "Thailand",
  "Other",
] as const;

const timezones = [
  "UTC-08:00 (Pacific Time)",
  "UTC-05:00 (Eastern Time)",
  "UTC+00:00 (GMT / UTC)",
  "UTC+01:00 (Central European Time)",
  "UTC+04:00 (Gulf Standard Time)",
  "UTC+05:30 (India Standard Time)",
  "UTC+06:00 (Bangladesh Standard Time)",
  "UTC+07:00 (Indochina Time)",
  "UTC+08:00 (Singapore / China Standard Time)",
  "UTC+09:00 (Japan / Korea Standard Time)",
  "UTC+10:00 (Australia Eastern Time)",
] as const;

type FormData = {
  name: string;
  email: string;
  country: string;
  timezone: string;
  message: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  country: "",
  timezone: "",
  message: "",
};

export default function InvestorInquiryForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // No paid form service. For now we only show a thank-you message.
    // This payload can be wired to local Strapi later.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Thank you</p>
        <h3 className="mt-3 text-2xl font-semibold text-slate-950">Your inquiry has been received.</h3>
        <p className="mt-3 leading-7 text-slate-700">
          Thank you for your interest in Greenova. We have recorded your message and will follow up
          using the contact details you provided.
        </p>
        <div className="mt-5 rounded-xl bg-white p-4 text-sm text-slate-600 ring-1 ring-emerald-100">
          <p><span className="font-medium text-slate-900">Name:</span> {form.name}</p>
          <p className="mt-1"><span className="font-medium text-slate-900">Email:</span> {form.email}</p>
          <p className="mt-1"><span className="font-medium text-slate-900">Country:</span> {form.country}</p>
          <p className="mt-1"><span className="font-medium text-slate-900">Timezone:</span> {form.timezone}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(initialForm);
            setSubmitted(false);
          }}
          className="mt-6 inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-emerald-400 hover:text-emerald-800"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-900">
          Name <span className="text-rose-600">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={onChange}
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-emerald-500 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2"
          placeholder="Your full name"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-900">
          Email <span className="text-rose-600">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={onChange}
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-emerald-500 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2"
          placeholder="you@example.com"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="country" className="block text-sm font-medium text-slate-900">
            Country <span className="text-rose-600">*</span>
          </label>
          <select
            id="country"
            name="country"
            required
            value={form.country}
            onChange={onChange}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-emerald-500 focus:border-emerald-500 focus:ring-2"
          >
            <option value="">Select a country</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="timezone" className="block text-sm font-medium text-slate-900">
            Timezone <span className="text-rose-600">*</span>
          </label>
          <select
            id="timezone"
            name="timezone"
            required
            value={form.timezone}
            onChange={onChange}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-emerald-500 focus:border-emerald-500 focus:ring-2"
          >
            <option value="">Select a timezone</option>
            {timezones.map((tz) => (
              <option key={tz} value={tz}>
                {tz}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-900">
          Message <span className="text-rose-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={onChange}
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-emerald-500 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2"
          placeholder="Tell us about your interest, partnership goals, or questions..."
        />
      </div>

      <p className="text-xs leading-5 text-slate-500">
        No paid form service is used. This demo form shows a confirmation message on submit.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-emerald-700 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
        >
          Submit Inquiry
        </button>
        <a
          href="https://wa.me/8801000000000"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-900 transition hover:border-[#25D366] hover:text-[#1a9a4a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-[#25D366]">
            <path d="M19.05 4.94A9.86 9.86 0 0 0 12.03 2C6.58 2 2.14 6.44 2.13 11.9c0 1.74.46 3.45 1.32 4.95L2.05 22l5.28-1.38a9.87 9.87 0 0 0 4.7 1.2h.01c5.45 0 9.89-4.44 9.89-9.9 0-2.64-1.03-5.13-2.88-6.98Zm-7.02 15.2h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.13.82.84-3.05-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.17 8.17 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23a7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.13.17 1.73 2.64 4.2 3.7.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.19.2-.58.2-1.08.14-1.19-.06-.1-.23-.16-.48-.29Z" />
          </svg>
          WhatsApp for International Inquiries
        </a>
      </div>
    </form>
  );
}
