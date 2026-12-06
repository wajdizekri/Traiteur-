import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";

/** The four service cards (used on Home and Services pages). */
export function ServiceCards({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s, i) => (
        <Reveal key={s.slug} delay={i * 0.08} className="h-full">
          <Link
            href={`/services/${s.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-3xl bg-ivory shadow-soft ring-1 ring-forest/8 transition-all duration-500 hover:-translate-y-2 hover:shadow-card"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={s.image}
                alt={s.title}
                fill
                sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/50 to-transparent opacity-60 transition group-hover:opacity-80" />
            </div>
            <div className="relative flex flex-1 flex-col items-center px-6 pt-10 pb-6 text-center">
              <span className="absolute -top-7 grid size-14 place-items-center rounded-full border-4 border-ivory bg-forest text-gold shadow-soft transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-gold group-hover:text-forest">
                <s.icon className="size-6" strokeWidth={1.7} />
              </span>
              <h3 className="text-2xl leading-tight font-semibold">{s.title}</h3>
              {detailed && <p className="mt-3 text-sm leading-relaxed text-muted">{s.excerpt}</p>}
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-semibold tracking-wider text-forest uppercase">
                Découvrir
                <span className="grid size-8 place-items-center rounded-full bg-cream transition-all duration-300 group-hover:bg-gold group-hover:text-forest">
                  <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </span>
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
