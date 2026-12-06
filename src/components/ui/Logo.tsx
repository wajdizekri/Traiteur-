import Link from "next/link";
import { Cloche } from "@/components/icons/Ornaments";

export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Traiteur Abou Youssef — Accueil"
      className={`group inline-flex flex-col items-center leading-none ${className}`}
    >
      <Cloche className="mb-1 h-5 w-8 text-gold transition-transform duration-500 group-hover:-translate-y-0.5" />
      <span className={`font-serif text-[1.35rem] font-semibold tracking-[0.06em] ${light ? "text-ivory" : "text-forest"}`}>
        ABOU YOUSSEF
      </span>
      <span className="mt-1 flex items-center gap-1.5 text-[0.6rem] font-semibold tracking-[0.35em] text-gold">
        <span className="h-px w-5 bg-gold/70" />
        TRAITEUR
        <span className="h-px w-5 bg-gold/70" />
      </span>
    </Link>
  );
}
