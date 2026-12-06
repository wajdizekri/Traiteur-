import Image from "next/image";
import { Check, Quote, Send, ArrowRight, Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OliveBranch } from "@/components/icons/Ornaments";
import { QUOTE_HREF } from "@/data/site";
import { specialties, stats, steps, testimonials } from "@/data/content";

export function Intro() {
  return (
    <section className="container-page grid items-center gap-14 py-24 lg:grid-cols-2">
      <Reveal className="relative">
        <div className="relative aspect-[4/5] w-4/5 overflow-hidden rounded-[2rem] shadow-card">
          <Image src="/images/chef-plating.jpg" alt="Notre chef dresse une assiette" fill sizes="40vw" className="object-cover" />
        </div>
        <div className="absolute right-0 bottom-[-2rem] aspect-square w-1/2 overflow-hidden rounded-[2rem] border-8 border-ivory shadow-card">
          <Image src="/images/salad-egg.jpg" alt="Salade fraîcheur" fill sizes="25vw" className="object-cover" />
        </div>
        <div className="absolute top-8 -right-2 grid size-28 animate-float place-items-center rounded-full bg-gold text-center text-forest-deep shadow-card sm:right-8">
          <div>
            <p className="font-serif text-3xl leading-none font-bold">10+</p>
            <p className="mt-1 text-[0.65rem] font-semibold tracking-wider uppercase">ans de<br />savoir-faire</p>
          </div>
        </div>
      </Reveal>

      <div>
        <SectionHeading
          align="left"
          eyebrow="Bienvenue chez Abou Youssef"
          title="Une cuisine de cœur, servie avec exigence."
          className="mb-6"
        />
        <Reveal delay={0.1}>
          <p className="text-lg leading-relaxed text-muted">
            Traiteur Abou Youssef est une maison tunisienne qui met la générosité de la table méditerranéenne au service
            des entreprises, des écoles et des familles. Chaque jour, notre équipe cuisine des plats faits maison, avec
            des produits frais et le sens du détail.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Recettes traditionnelles tunisiennes", "Produits frais & de saison", "Menus adaptés à chaque budget", "Livraison à Tunis et Grand Tunis"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm font-medium text-forest">
                <span className="grid size-6 place-items-center rounded-full bg-gold/15 text-gold">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <LinkButton href="/a-propos">
              Notre histoire <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </LinkButton>
            <div className="text-sm">
              <p className="font-serif text-xl font-semibold text-forest italic">Nejib Khiari</p>
              <p className="text-muted">Fondateur & responsable</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-forest py-16 text-ivory">
      <div className="pattern-zellige absolute inset-0 opacity-50" />
      <div className="container-page relative grid grid-cols-2 gap-10 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="text-center">
            <p className="font-serif text-5xl font-semibold text-gold sm:text-6xl">{s.value}</p>
            <p className="mt-2 text-sm tracking-wide text-ivory/75">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function SpecialtiesMarquee() {
  const items = [...specialties, ...specialties];
  return (
    <div className="overflow-hidden border-y border-gold/20 bg-cream py-5" aria-hidden>
      <div className="flex w-max animate-marquee gap-10">
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-10 font-serif text-2xl font-semibold text-forest/80 italic">
            {s}
            <span className="size-1.5 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function BusinessBanner() {
  return (
    <section className="container-page py-10">
      <Reveal className="relative grid overflow-hidden rounded-[2rem] bg-forest shadow-card lg:grid-cols-2">
        <div className="pattern-zellige absolute inset-0 opacity-50" />
        <OliveBranch className="absolute -bottom-4 left-2 size-36 text-gold/30" />
        <div className="relative z-10 p-8 sm:p-12 lg:p-16">
          <p className="eyebrow mb-4">
            <span className="h-px w-8 bg-gold" /> Offre entreprises
          </p>
          <h2 className="text-4xl leading-tight font-semibold text-ivory sm:text-5xl">
            Des repas réguliers pour vos équipes
          </h2>
          <p className="mt-4 max-w-md text-ivory/75">
            Offrez à vos collaborateurs des repas savoureux et équilibrés, livrés chaque jour sur votre lieu de travail.
          </p>
          <ul className="mt-7 space-y-3">
            {["Menus hebdomadaires variés", "Livraison quotidienne à l'heure", "Facturation mensuelle simplifiée"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm text-ivory/90">
                <Check className="size-4 text-gold" strokeWidth={3} /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <LinkButton href={QUOTE_HREF} variant="gold" size="lg">
              <Send className="size-4" /> Demander un devis
            </LinkButton>
            <LinkButton href="/entreprises" variant="light" size="lg">
              En savoir plus <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </LinkButton>
          </div>
        </div>
        <div className="relative min-h-72">
          <Image src="/images/lunch-bowl.jpg" alt="Repas équilibré pour les équipes" fill sizes="50vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest via-transparent to-transparent lg:bg-gradient-to-r" />
        </div>
      </Reveal>
    </section>
  );
}

export function Process() {
  return (
    <section className="container-page py-24">
      <SectionHeading eyebrow="Comment ça marche" title="Simple, de la demande au service" subtitle="Quatre étapes pour une prestation sans souci, quelle que soit la taille de votre projet." />
      <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="absolute top-10 right-[12%] left-[12%] hidden h-px border-t-2 border-dashed border-gold/40 lg:block" />
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.1} className="relative text-center">
            <div className="relative mx-auto grid size-20 place-items-center rounded-full bg-cream text-forest ring-8 ring-ivory transition duration-500 hover:bg-forest hover:text-gold">
              <s.icon className="size-8" strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 grid size-7 place-items-center rounded-full bg-gold text-xs font-bold text-forest-deep">
                {i + 1}
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="bg-cream py-24">
      <div className="container-page">
        <SectionHeading eyebrow="Ils nous font confiance" title="Ce que disent nos clients" />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="relative h-full rounded-3xl bg-ivory p-8 shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-card">
                <Quote className="absolute top-6 right-6 size-10 text-gold/20" />
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 font-serif text-xl leading-snug text-forest italic">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-forest/10 pt-5">
                  <span className="grid size-11 place-items-center rounded-full bg-forest font-serif text-lg font-semibold text-gold">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-forest">{t.name}</span>
                    <span className="text-xs text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
