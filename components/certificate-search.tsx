"use client";

import { FormEvent, useState } from "react";
import { validateRegistrationNumber } from "@/lib/validation";

type CertificateResult = {
  certificateUrl: string;
  issueDate?: string;
};

export function CertificateSearch() {
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CertificateResult | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setResult(null);

    const validated = validateRegistrationNumber(registrationNumber);
    if (!validated.ok) {
      setError(validated.error);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        `/api/certificate?registrationNumber=${encodeURIComponent(validated.registrationNumber)}`,
      );
      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        certificateUrl?: string;
        issueDate?: string;
      };

      if (!response.ok || !data.success || !data.certificateUrl) {
        setError(data.message ?? "प्रमाणपत्र उपलब्ध नहीं है।");
        return;
      }

      setResult({ certificateUrl: data.certificateUrl, issueDate: data.issueDate });
    } catch {
      setError("सर्वर से संपर्क नहीं हो सका। कृपया बाद में पुनः प्रयास करें।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-4 rounded-2xl bg-white p-5 shadow">
      <h2 className="text-2xl font-bold text-amber-900">प्रमाणपत्र खोजें</h2>

      <form onSubmit={onSubmit} className="space-y-3" noValidate>
        <label className="block space-y-1">
          <span className="text-base font-semibold">पंजीकरण क्रमांक</span>
          <input
            value={registrationNumber}
            onChange={(event) => setRegistrationNumber(event.target.value.toUpperCase())}
            placeholder="SSLTC-2026-00001"
            required
            className="w-full rounded-xl border border-amber-200 px-4 py-3 text-base uppercase"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-amber-600 px-4 py-3 text-lg font-bold text-white hover:bg-amber-700 disabled:opacity-70"
        >
          {loading ? "खोज जारी है..." : "प्रमाणपत्र खोजें"}
        </button>
      </form>

      {error ? <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p> : null}

      {result ? (
        <div className="space-y-3 rounded-xl bg-emerald-50 p-4">
          <p className="font-semibold text-emerald-800">प्रमाणपत्र उपलब्ध है।</p>
          {result.issueDate ? <p className="text-sm text-zinc-700">जारी तिथि: {result.issueDate}</p> : null}
          <div className="grid gap-2 sm:grid-cols-2">
            <a
              href={result.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-emerald-600 px-4 py-3 text-center text-base font-bold text-white hover:bg-emerald-700"
            >
              प्रमाणपत्र खोलें
            </a>
            <a
              href={result.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="rounded-xl bg-sky-600 px-4 py-3 text-center text-base font-bold text-white hover:bg-sky-700"
            >
              प्रमाणपत्र डाउनलोड करें
            </a>
          </div>
        </div>
      ) : null}
    </section>
  );
}
