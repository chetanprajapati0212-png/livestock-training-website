import Link from "next/link";
import { COURSES, SITE_NAME } from "@/lib/constants";

export default function Home() {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl bg-white p-5 shadow">
        <h1 className="text-2xl font-extrabold text-amber-900">{SITE_NAME}</h1>
        <p className="mt-3 text-base leading-7 text-zinc-800">
          ग्रामीण युवाओं और पशुपालकों के लिए व्यावहारिक प्रशिक्षण। अभी पंजीकरण करें और सफल प्रशिक्षण के बाद अपना
          प्रमाणपत्र डाउनलोड करें।
        </p>
      </div>

      <div className="grid gap-3">
        <Link
          href="/register"
          className="rounded-2xl bg-amber-600 px-5 py-4 text-center text-lg font-bold text-white shadow hover:bg-amber-700"
        >
          नया पंजीकरण करें
        </Link>
        <Link
          href="/certificate"
          className="rounded-2xl bg-emerald-600 px-5 py-4 text-center text-lg font-bold text-white shadow hover:bg-emerald-700"
        >
          प्रमाणपत्र डाउनलोड करें
        </Link>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow">
        <h2 className="text-xl font-bold text-amber-900">लोकप्रिय पाठ्यक्रम</h2>
        <ul className="mt-3 space-y-2 text-base text-zinc-800">
          {COURSES.slice(0, 4).map((course) => (
            <li key={course} className="rounded-xl bg-amber-50 px-3 py-2">
              {course}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
