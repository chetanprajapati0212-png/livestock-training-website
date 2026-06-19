import { CertificateSearch } from "@/components/certificate-search";

export default function CertificatePage() {
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-bold text-amber-900">प्रमाणपत्र डाउनलोड</h1>
      <p className="text-zinc-800">अपना पंजीकरण क्रमांक दर्ज करें और उपलब्ध होने पर प्रमाणपत्र देखें या डाउनलोड करें।</p>
      <CertificateSearch />
    </section>
  );
}
