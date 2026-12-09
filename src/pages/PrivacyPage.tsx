import { Link } from "react-router-dom";
import { PrivacyContent } from "@/components/PrivacyModal";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return <>
    <main className="container mx-auto max-w-3xl px-6 py-12">
      <Link to="/" className="text-sm text-muted-foreground underline">Voltar para Finexis</Link>
      <h1 className="text-3xl font-bold mt-6 mb-10">Política de Privacidade</h1>
      <PrivacyContent />
    </main>
    <Footer />
  </>;
}