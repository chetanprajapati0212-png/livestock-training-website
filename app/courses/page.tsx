import { COURSES } from "@/lib/constants";

export default function CoursesPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold text-amber-900">पाठ्यक्रम</h1>
      <p className="rounded-2xl bg-white p-4 leading-7 text-zinc-800 shadow">
        सभी पाठ्यक्रम ग्रामीण उद्यमिता और आय वृद्धि को ध्यान में रखकर तैयार किए गए हैं।
      </p>

      <div className="grid gap-3">
        {COURSES.map((course) => (
          <article key={course} className="rounded-2xl bg-white p-4 shadow">
            <h2 className="text-lg font-semibold text-amber-900">{course}</h2>
            <p className="mt-2 text-zinc-700">अवधि: 7 से 15 दिन | माध्यम: हिंदी | प्रशिक्षण: व्यावहारिक + सैद्धांतिक</p>
          </article>
        ))}
      </div>
    </section>
  );
}
