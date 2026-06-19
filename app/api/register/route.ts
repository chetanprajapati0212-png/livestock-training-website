import { NextResponse } from "next/server";
import { ensureEndpoint, regEndpoint } from "@/lib/api";
import { validateRegistrationInput, type RegistrationInput } from "@/lib/validation";

type RegisterResponse = {
  statusCode?: number;
  success?: boolean;
  message?: string;
  registrationNumber?: string;
};

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as RegistrationInput;
    const validated = validateRegistrationInput(data);

    if (!validated.ok) {
      return NextResponse.json({ success: false, message: validated.error }, { status: 400 });
    }

    const endpoint = ensureEndpoint(regEndpoint, "पंजीकरण सेवा अभी उपलब्ध नहीं है।");

    const scriptResponse = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validated.payload),
      cache: "no-store",
    });

    const result = (await scriptResponse.json()) as RegisterResponse;

    if (!scriptResponse.ok || !result.success || !result.registrationNumber) {
      const status =
        result.statusCode === 409 || scriptResponse.status === 409
          ? 409
          : result.statusCode && result.statusCode >= 400
            ? result.statusCode
            : 400;
      return NextResponse.json(
        {
          success: false,
          message: result.message ?? "पंजीकरण असफल रहा। कृपया सही जानकारी दें।",
        },
        { status },
      );
    }

    return NextResponse.json({
      success: true,
      message: "पंजीकरण सफल हुआ।",
      registrationNumber: result.registrationNumber,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "सर्वर त्रुटि";
    return NextResponse.json(
      {
        success: false,
        message:
          message === "पंजीकरण सेवा अभी उपलब्ध नहीं है।"
            ? message
            : "तकनीकी समस्या आई। कृपया कुछ देर बाद पुनः प्रयास करें।",
      },
      { status: 500 },
    );
  }
}
