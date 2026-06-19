import { REGISTRATION_PATTERN } from "@/lib/constants";

export type RegistrationInput = {
  name: string;
  fatherName: string;
  mobile: string;
  email: string;
  address: string;
  state: string;
  district: string;
  course: string;
};

export const cleanText = (value: string) =>
  value
    .trim()
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ");

export const normalizeEmail = (value: string) => cleanText(value).toLowerCase();

export const normalizeMobile = (value: string) => value.replace(/\D/g, "").slice(0, 10);

function isValidEmail(value: string) {
  if (value.length > 254 || value.includes(" ")) return false;

  const parts = value.split("@");
  if (parts.length !== 2) return false;

  const [local, domain] = parts;
  if (!local || !domain || domain.length < 3) return false;
  if (domain.startsWith(".") || domain.endsWith(".")) return false;
  if (!domain.includes(".")) return false;

  return true;
}

export function validateRegistrationInput(input: RegistrationInput) {
  const payload: RegistrationInput = {
    name: cleanText(input.name),
    fatherName: cleanText(input.fatherName),
    mobile: normalizeMobile(input.mobile),
    email: normalizeEmail(input.email),
    address: cleanText(input.address),
    state: cleanText(input.state),
    district: cleanText(input.district),
    course: cleanText(input.course),
  };

  const missing = Object.entries(payload).find(([, value]) => !value);
  if (missing) {
    return { ok: false as const, error: "कृपया सभी आवश्यक जानकारी भरें।" };
  }

  if (!/^[6-9]\d{9}$/.test(payload.mobile)) {
    return { ok: false as const, error: "मोबाइल नंबर 10 अंकों का सही भारतीय नंबर होना चाहिए।" };
  }

  if (!isValidEmail(payload.email)) {
    return { ok: false as const, error: "कृपया सही ईमेल पता दर्ज करें।" };
  }

  return { ok: true as const, payload };
}

export function validateRegistrationNumber(value: string) {
  const cleaned = cleanText(value).toUpperCase();

  if (!REGISTRATION_PATTERN.test(cleaned)) {
    return {
      ok: false as const,
      error: "पंजीकरण क्रमांक का प्रारूप SSLTC-2026-00001 जैसा होना चाहिए।",
    };
  }

  return { ok: true as const, registrationNumber: cleaned };
}
