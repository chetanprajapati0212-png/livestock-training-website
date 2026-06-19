"use client";

import { FormEvent, useMemo, useState } from "react";
import { COURSES, SUPPORT_EMAIL, SUPPORT_MOBILE } from "@/lib/constants";
import { validateRegistrationInput, type RegistrationInput } from "@/lib/validation";

const INITIAL_STATE: RegistrationInput = {
  name: "",
  fatherName: "",
  mobile: "",
  email: "",
  address: "",
  state: "",
  district: "",
  course: "",
};

export function RegisterForm() {
  const [form, setForm] = useState<RegistrationInput>(INITIAL_STATE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");

  const success = useMemo(() => Boolean(registrationNumber), [registrationNumber]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const validated = validateRegistrationInput(form);
    if (!validated.ok) {
      setError(validated.error);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated.payload),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        registrationNumber?: string;
      };

      if (!response.ok || !data.success || !data.registrationNumber) {
        setError(data.message ?? "पंजीकरण पूरा नहीं हो सका। कृपया बाद में पुनः प्रयास करें।");
        return;
      }

      setRegistrationNumber(data.registrationNumber);
      setForm(INITIAL_STATE);
    } catch {
      setError("सर्वर से संपर्क नहीं हो सका। कृपया इंटरनेट जांचें और पुनः प्रयास करें।");
    } finally {
      setLoading(false);
    }
  };

  const copyRegistrationNumber = async () => {
    if (!registrationNumber) return;
    try {
      await navigator.clipboard.writeText(registrationNumber);
    } catch {
      setError("क्रमांक कॉपी नहीं हो पाया। कृपया उसे हाथ से लिख लें।");
    }
  };

  if (success) {
    return (
      <section className="space-y-4 rounded-2xl bg-white p-5 shadow">
        <h2 className="text-2xl font-bold text-emerald-700">पंजीकरण सफल हुआ</h2>
        <p className="text-base text-zinc-800">आपका पंजीकरण क्रमांक नीचे दिया गया है:</p>
        <p className="rounded-xl bg-emerald-50 px-4 py-3 text-xl font-extrabold text-emerald-800">{registrationNumber}</p>
        <button
          type="button"
          onClick={copyRegistrationNumber}
          className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-lg font-bold text-white hover:bg-emerald-700"
        >
          पंजीकरण क्रमांक कॉपी करें
        </button>

        <div className="rounded-xl bg-amber-50 p-4 text-sm leading-7 text-zinc-800">
          <p className="font-bold text-amber-900">सहायता के लिए संपर्क करें</p>
          <p>मोबाइल: {SUPPORT_MOBILE}</p>
          <p>ईमेल: {SUPPORT_EMAIL}</p>
        </div>
      </section>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl bg-white p-5 shadow" noValidate>
      <h2 className="text-2xl font-bold text-amber-900">नया पंजीकरण</h2>

      <Field label="नाम" value={form.name} onChange={(value) => setForm((prev) => ({ ...prev, name: value }))} />
      <Field
        label="पिता का नाम"
        value={form.fatherName}
        onChange={(value) => setForm((prev) => ({ ...prev, fatherName: value }))}
      />
      <Field
        label="मोबाइल नंबर"
        inputMode="numeric"
        maxLength={10}
        value={form.mobile}
        onChange={(value) => setForm((prev) => ({ ...prev, mobile: value.replace(/\D/g, "") }))}
      />
      <Field
        label="ईमेल"
        type="email"
        value={form.email}
        onChange={(value) => setForm((prev) => ({ ...prev, email: value }))}
      />
      <Field
        label="पूरा पता"
        value={form.address}
        onChange={(value) => setForm((prev) => ({ ...prev, address: value }))}
      />
      <Field label="राज्य" value={form.state} onChange={(value) => setForm((prev) => ({ ...prev, state: value }))} />
      <Field
        label="जिला"
        value={form.district}
        onChange={(value) => setForm((prev) => ({ ...prev, district: value }))}
      />

      <label className="block space-y-1">
        <span className="text-base font-semibold text-zinc-900">पाठ्यक्रम</span>
        <select
          value={form.course}
          onChange={(event) => setForm((prev) => ({ ...prev, course: event.target.value }))}
          className="w-full rounded-xl border border-amber-200 px-4 py-3 text-base"
          required
        >
          <option value="">पाठ्यक्रम चुनें</option>
          {COURSES.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
      </label>

      {error ? <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-amber-600 px-4 py-3 text-lg font-bold text-white hover:bg-amber-700 disabled:opacity-70"
      >
        {loading ? "पंजीकरण हो रहा है..." : "पंजीकरण जमा करें"}
      </button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  inputMode,
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  inputMode?: "text" | "numeric" | "email";
  maxLength?: number;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-base font-semibold text-zinc-900">{label}</span>
      <input
        required
        type={type}
        inputMode={inputMode}
        maxLength={maxLength}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-amber-200 px-4 py-3 text-base"
      />
    </label>
  );
}
