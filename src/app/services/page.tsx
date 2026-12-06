import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check, Send } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCards } from "@/components/home/ServiceCards";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { services } from "@/data/services";
import { QUOTE_HREF } from "@/data/site";

export const metadata: Metadata = { title: "Nos services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title="Une offre complète, pour chaque occasion."
        subtitle="Entreprises, écoles, fêtes de famille ou grandes réceptions : nous adaptons notre cuisine et notre service à chacun de vos projets."
        image="/images/reception.jpg"
        crumbs={[{ label: "Nos services" }]}
      >
        <LinkButton href={QUOTE_HREF} variant="gold" size="lg">
          <Send className="size-4" /> Demander un devis
        </LinkButton>
        <LinkButton href="/menus" variant="light" size="lg">
          Voir nos menus
        </LinkButton>
      </PageHero>

      <section className="container-page py-24">
        <SectionHeading eyebrow="Quatre expertises" title="Choisissez votre prestation" subtitle="Cliquez sur une carte pour découvrir le détail du service." />
        <ServiceCards detailed />
      </section>

      <section className="bg-cream py-24">
        <div className="container-page space-y-24">
          {services.map((s, i) => (
            <div key={s.slug} id={s.slug} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2">
              <Reveal className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-card">
                  <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-700 hover:scale-105" />
                </div>
                <span className={`absolute -bottom-6 grid size-20 place-items-center rounded-2xl bg-forest text-gold shadow-card ${i % 2 ? "-left-4" : "-right-4"}`}>
                  <s.icon className="size-9" strokeWidth={1.5} />
                </span>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="eyebrow mb-3">
                  <span className="h-px w-8 bg-gold" /> 0{i + 1}
                </p>
                <h2 className="text-4xl font-semibold sm:text-5xl">{s.title}</h2>
                <p className="mt-3 font-serif text-xl text-olive italic">{s.tagline}</p>
                <p className="mt-5 leading-relaxed text-muted">{s.description}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm text-forest">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={3} /> {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <LinkButton href={`/services/${s.slug}`}>
                    Découvrir le service <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </LinkButton>
                  <LinkButton href={QUOTE_HREF} variant="outline">
                    Demander un devis
                  </LinkButton>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
