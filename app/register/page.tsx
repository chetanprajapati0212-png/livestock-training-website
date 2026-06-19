import { RegisterForm } from "@/components/register-form";

export default function RegisterPage() {
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-bold text-amber-900">पंजीकरण</h1>
      <p className="text-zinc-800">कृपया सही जानकारी भरें। एक मोबाइल नंबर या ईमेल से केवल एक पंजीकरण मान्य है।</p>
      <RegisterForm />
    </section>
  );
}
