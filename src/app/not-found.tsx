import { ArrowLeft } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { Cloche } from "@/components/icons/Ornaments";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <Cloche className="h-16 w-24 animate-float text-gold" />
      <p className="mt-6 font-serif text-8xl font-semibold text-forest">404</p>
      <h1 className="mt-2 text-3xl font-semibold">Ce plat n’est pas au menu…</h1>
      <p className="mt-3 text-muted">La page que vous cherchez n’existe pas ou a été déplacée.</p>
      <LinkButton href="/" className="mt-8">
        <ArrowLeft className="size-4" /> Retour à l’accueil
      </LinkButton>
    </section>
  );
}
