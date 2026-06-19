import Link from "next/link";
import { NAV_ITEMS, SITE_NAME } from "@/lib/constants";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col bg-white">
      <header className="sticky top-0 z-20 border-b border-amber-200 bg-amber-50/95 px-4 py-3 backdrop-blur">
        <p className="text-lg font-extrabold text-amber-900">{SITE_NAME}</p>
      </header>

      <nav className="grid grid-cols-2 gap-2 border-b border-amber-100 bg-amber-50 px-3 py-3 sm:grid-cols-3">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl border border-amber-300 bg-white px-3 py-3 text-center text-sm font-semibold text-amber-900 shadow-sm transition hover:bg-amber-100"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <main className="flex-1 px-4 py-5">{children}</main>

      <footer className="border-t border-amber-100 bg-amber-50 px-4 py-4 text-center text-sm text-amber-900">
        <p>{SITE_NAME}</p>
        <p className="mt-1">सभी अधिकार सुरक्षित</p>
      </footer>
    </div>
  );
}
