import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "श्री सती लाइवस्टॉक ट्रेनिंग सेंटर",
  description: "पशुपालन प्रशिक्षण, पंजीकरण और प्रमाणपत्र डाउनलोड की सुविधा",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className="min-h-screen bg-amber-100 text-zinc-900 antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
