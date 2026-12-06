import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Building2, CalendarSync, Check, GraduationCap, Settings2, Send, UsersRound, UtensilsCrossed } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Process } from "@/components/home/HomeSections";
import { QUOTE_HREF } from "@/data/site";

export const metadata: Metadata = { title: "Entreprises" };

const offers = [
  { icon: UtensilsCrossed, title: "Restauration collective", text: "Une solution de restauration complète pour vos sites, avec des menus variés chaque jour." },
  { icon: UsersRound, title: "Repas pour collaborateurs", text: "Plateaux repas individuels ou buffets livrés directement dans vos locaux." },
  { icon: GraduationCap, title: "Cantines & établissements scolaires", text: "Des repas équilibrés pour les élèves et le personnel, livrés en liaison chaude." },
  { icon: CalendarSync, title: "Commandes régulières", text: "Planifiez vos repas à la semaine ou au mois, avec facturation mensuelle." },
  { icon: Settings2, title: "Solutions personnalisées", text: "Régimes spécifiques, budget par couvert, horaires : nous nous adaptons à vous." },
  { icon: Building2, title: "Séminaires & événements", text: "Pauses café, déjeuners de séminaire, inaugurations et fêtes de fin d’année." },
];

const plans = [
  { name: "Ponctuel", desc: "Pour une réunion ou un événement", features: ["Plateaux repas ou buffet", "Livraison à l’heure", "Devis sous 24 h"] },
  { name: "Abonnement", desc: "Repas quotidiens pour vos équipes", features: ["Menus hebdomadaires", "Tarif préférentiel", "Facturation mensuelle", "Interlocuteur dédié"], featured: true },
  { name: "Sur mesure", desc: "Restauration collective & écoles", features: ["Étude de vos besoins", "Menus validés ensemble", "Volumes importants"] },
];

export default function EntreprisesPage() {
  return (
    <>
      <PageHero
        eyebrow="Offre entreprises"
        title="Des repas de qualité pour vos équipes, chaque jour."
        subtitle="Restauration collective, repas pour collaborateurs, cantines scolaires : une offre fiable et savoureuse pour les professionnels de Tunis et du Grand Tunis."
        image="/images/office.jpg"
        crumbs={[{ label: "Entreprises" }]}
      >
        <LinkButton href={QUOTE_HREF} variant="gold" size="lg">
          <Send className="size-4" /> Demander un devis
        </LinkButton>
        <LinkButton href="#offres" variant="light" size="lg">
          Nos solutions
        </LinkButton>
      </PageHero>

      <section id="offres" className="container-page scroll-mt-24 py-24">
        <SectionHeading eyebrow="Nos solutions" title="Une restauration adaptée à votre organisation" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((o, i) => (
            <Reveal key={o.title} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-3xl border border-forest/10 bg-ivory p-8 transition duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:bg-cream hover:shadow-card">
                <span className="grid size-14 place-items-center rounded-2xl bg-cream text-forest transition duration-500 group-hover:bg-forest group-hover:text-gold">
                  <o.icon className="size-7" strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 text-2xl font-semibold">{o.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{o.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="relative overflow-hidden bg-forest py-24">
        <div className="pattern-zellige absolute inset-0 opacity-50" />
        <div className="container-page relative grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src="/images/buffet.jpg" alt="Buffet d'entreprise" fill sizes="50vw" className="object-cover" />
            </div>
            <div className="absolute -right-3 -bottom-8 rounded-2xl bg-ivory p-5 shadow-card sm:right-8">
              <p className="font-serif text-4xl font-semibold text-forest">98 %</p>
              <p className="text-xs text-muted">de livraisons à l’heure</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading light align="left" eyebrow="Pourquoi nous choisir" title="Un partenaire fiable pour vos repas du quotidien" className="mb-8" />
            <Reveal delay={0.1}>
              <ul className="space-y-4">
                {[
                  "Une cuisine maison préparée le jour même",
                  "Des menus qui changent chaque semaine",
                  "Une logistique maîtrisée et ponctuelle",
                  "Des tarifs dégressifs selon les volumes",
                  "Un interlocuteur unique et disponible",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-4 text-ivory/90">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold text-forest-deep">
                      <Check className="size-4" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <LinkButton href={QUOTE_HREF} variant="gold" size="lg" className="mt-10">
                <Send className="size-4" /> Demander un devis
              </LinkButton>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="container-page py-24">
        <SectionHeading eyebrow="Formules" title="Choisissez votre rythme" subtitle="Tarifs communiqués sur devis, selon le nombre de couverts et la fréquence." />
        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <div className={`relative flex h-full flex-col rounded-3xl p-8 transition duration-500 hover:-translate-y-1.5 ${p.featured ? "bg-forest text-ivory shadow-card md:-my-4 md:py-12" : "bg-cream"}`}>
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-[0.65rem] font-bold tracking-widest text-forest-deep uppercase">Recommandé</span>
                )}
                <h3 className={`text-3xl font-semibold ${p.featured ? "text-ivory" : ""}`}>{p.name}</h3>
                <p className={`mt-2 text-sm ${p.featured ? "text-ivory/70" : "text-muted"}`}>{p.desc}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <Check className="size-4 text-gold" strokeWidth={3} /> {f}
                    </li>
                  ))}
                </ul>
                <LinkButton href={QUOTE_HREF} variant={p.featured ? "gold" : "primary"} className="mt-8 w-full">
                  Demander un devis <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </LinkButton>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="bg-cream">
        <Process />
      </div>

      <CtaBanner title="Parlons de vos équipes" text="Recevez une proposition adaptée à votre effectif, votre budget et vos horaires." image="/images/colorful-salad.jpg" />
    </>
  );
}
