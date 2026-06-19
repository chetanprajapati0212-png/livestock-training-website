import { SUPPORT_EMAIL, SUPPORT_MOBILE } from "@/lib/constants";

export default function ContactPage() {
  return (
    <section className="space-y-4 rounded-2xl bg-white p-5 shadow">
      <h1 className="text-2xl font-bold text-amber-900">संपर्क</h1>
      <p className="leading-7 text-zinc-800">पंजीकरण, प्रशिक्षण या प्रमाणपत्र से संबंधित सहायता के लिए नीचे दिए गए माध्यम से संपर्क करें।</p>

      <div className="space-y-2 rounded-xl bg-amber-50 p-4 text-base text-zinc-800">
        <p>
          <span className="font-bold">मोबाइल:</span> {SUPPORT_MOBILE}
        </p>
        <p>
          <span className="font-bold">ईमेल:</span> {SUPPORT_EMAIL}
        </p>
      </div>
    </section>
  );
}
