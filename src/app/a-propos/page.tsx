import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Quote, Send } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { StatsBand } from "@/components/home/HomeSections";
import { ServiceCards } from "@/components/home/ServiceCards";
import { values } from "@/data/content";
import { QUOTE_HREF, site } from "@/data/site";

export const metadata: Metadata = { title: "À propos" };

const approach = [
  { title: "Écouter", text: "Chaque projet commence par un échange pour comprendre vos besoins, vos invités et votre budget." },
  { title: "Cuisiner", text: "Nos plats sont préparés le jour même dans notre cuisine, à partir de produits frais et de saison." },
  { title: "Servir", text: "Livraison, installation, service : nous veillons à chaque détail jusqu’au dernier invité." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Une histoire de famille, de goût et de partage."
        subtitle="Depuis Tunis, Traiteur Abou Youssef met la générosité de la cuisine tunisienne au service de vos tables."
        image="/images/chef-kitchen.jpg"
        crumbs={[{ label: "À propos" }]}
      />

      {/* Story */}
      <section className="container-page grid items-center gap-14 py-24 lg:grid-cols-2">
        <div>
          <SectionHeading align="left" eyebrow="Notre histoire" title="Cuisiner comme à la maison, pour beaucoup de monde." className="mb-6" />
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Traiteur Abou Youssef est né d’une passion simple : réunir les gens autour d’une bonne table. Fondée et
              dirigée par <strong className="text-forest">{site.manager}</strong>, la maison s’est construite sur les recettes
              transmises en famille et sur l’exigence du travail bien fait.
            </p>
            <p>
              Aujourd’hui, nous accompagnons les entreprises, les écoles et les particuliers de Tunis et du Grand Tunis,
              du repas quotidien des équipes jusqu’aux grandes célébrations familiales.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 rounded-3xl bg-cream p-7">
            <Quote className="size-8 text-gold" />
            <p className="mt-3 font-serif text-2xl leading-snug text-forest italic">
              « Un bon repas, c’est d’abord un moment partagé. Notre mission est de rendre chaque moment savoureux. »
            </p>
            <p className="mt-4 text-sm font-semibold text-forest">
              {site.manager} <span className="font-normal text-muted">— Fondateur</span>
            </p>
          </Reveal>
        </div>
        <Reveal className="grid grid-cols-2 gap-4">
          <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[2rem] shadow-card">
            <Image src="/images/chef-portrait.jpg" alt="Notre chef" fill sizes="50vw" className="object-cover" />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-soft">
            <Image src="/images/cutting.jpg" alt="Préparation des légumes" fill sizes="25vw" className="object-cover" />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-soft">
            <Image src="/images/crudites.jpg" alt="Produits frais" fill sizes="25vw" className="object-cover" />
          </div>
        </Reveal>
      </section>

      <StatsBand />

      {/* Values */}
      <section className="container-page py-24">
        <SectionHeading eyebrow="Nos valeurs" title="Ce qui nous guide chaque jour" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="group h-full rounded-3xl bg-cream p-8 text-center transition duration-500 hover:-translate-y-1.5 hover:bg-forest">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-ivory text-forest transition duration-500 group-hover:bg-gold">
                  <v.icon className="size-7" strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 text-2xl font-semibold transition group-hover:text-ivory">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted transition group-hover:text-ivory/70">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section className="relative overflow-hidden bg-forest-deep py-24">
        <Image src="/images/hero-dish.jpg" alt="" fill sizes="100vw" className="object-cover opacity-20" />
        <div className="container-page relative">
          <SectionHeading light eyebrow="Notre approche" title="Écouter, cuisiner, servir" />
          <div className="grid gap-6 md:grid-cols-3">
            {approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.1}>
                <div className="h-full rounded-3xl border border-ivory/15 bg-ivory/5 p-8 backdrop-blur transition hover:border-gold/60">
                  <span className="font-serif text-6xl font-semibold text-gold/60">0{i + 1}</span>
                  <h3 className="mt-2 text-3xl font-semibold text-ivory">{a.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/70">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-24">
        <SectionHeading eyebrow="Nos services" title="Ce que nous faisons pour vous" />
        <ServiceCards />
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <LinkButton href="/services" variant="outline">
            Tous nos services <ArrowRight className="size-4" />
          </LinkButton>
          <LinkButton href={QUOTE_HREF}>
            <Send className="size-4 text-gold" /> Demander un devis
          </LinkButton>
        </div>
      </section>

      <CtaBanner image="/images/wedding.jpg" />
    </>
  );
}
