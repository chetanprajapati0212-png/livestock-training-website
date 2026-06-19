import { NextResponse } from "next/server";
import { ensureEndpoint, certificateEndpoint } from "@/lib/api";
import { validateRegistrationNumber } from "@/lib/validation";

type CertificateResponse = {
  statusCode?: number;
  success?: boolean;
  message?: string;
  certificateUrl?: string;
  issueDate?: string;
};

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const registrationNumber = url.searchParams.get("registrationNumber") ?? "";
    const validated = validateRegistrationNumber(registrationNumber);

    if (!validated.ok) {
      return NextResponse.json({ success: false, message: validated.error }, { status: 400 });
    }

    const endpoint = ensureEndpoint(certificateEndpoint, "प्रमाणपत्र सेवा अभी उपलब्ध नहीं है।");
    const scriptUrl = new URL(endpoint);
    scriptUrl.searchParams.set("registrationNumber", validated.registrationNumber);

    const scriptResponse = await fetch(scriptUrl, {
      method: "GET",
      cache: "no-store",
    });

    const result = (await scriptResponse.json()) as CertificateResponse;

    if (!scriptResponse.ok || !result.success || !result.certificateUrl) {
      const status =
        result.statusCode && result.statusCode >= 400 ? result.statusCode : 404;
      return NextResponse.json(
        {
          success: false,
          message: result.message ?? "प्रमाणपत्र उपलब्ध नहीं है।",
        },
        { status },
      );
    }

    return NextResponse.json({
      success: true,
      certificateUrl: result.certificateUrl,
      issueDate: result.issueDate,
      message: "प्रमाणपत्र उपलब्ध है।",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "सर्वर त्रुटि";
    return NextResponse.json(
      {
        success: false,
        message:
          message === "प्रमाणपत्र सेवा अभी उपलब्ध नहीं है।"
            ? message
            : "तकनीकी समस्या आई। कृपया कुछ देर बाद पुनः प्रयास करें।",
      },
      { status: 500 },
    );
  }
}
