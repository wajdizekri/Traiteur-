import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForms } from "@/components/contact/ContactForms";
import { socialLinks, WhatsAppIcon } from "@/components/icons/Social";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

const cards = [
  { icon: Phone, label: "Téléphone", value: site.phone, href: site.phoneHref },
  { icon: Mail, label: "Email", value: site.email, href: site.emailHref },
  { icon: MapPin, label: "Localisation", value: site.area },
  { icon: Clock, label: "Horaires", value: site.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre prochain repas."
        subtitle="Une question, un projet, une demande de devis ? Notre équipe vous répond sous 24 h."
        image="/images/plates.jpg"
        crumbs={[{ label: "Contact" }]}
      />

      <section className="container-page relative z-10 -mt-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => {
            const inner = (
              <>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-forest text-gold transition duration-500 group-hover:bg-gold group-hover:text-forest">
                  <c.icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold tracking-wider text-muted uppercase">{c.label}</span>
                  <span className="block truncate font-semibold text-forest">{c.value}</span>
                </span>
              </>
            );
            const cls = "group flex h-full items-center gap-4 rounded-3xl bg-ivory p-5 shadow-card ring-1 ring-forest/8 transition hover:-translate-y-1";
            return (
              <Reveal key={c.label} delay={i * 0.08}>
                {c.href ? (
                  <a href={c.href} className={cls}>
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="formulaire" className="container-page grid scroll-mt-24 gap-10 py-20 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="eyebrow mb-3">
            <span className="h-px w-8 bg-gold" /> Formulaires
          </p>
          <h2 className="mb-8 text-4xl font-semibold sm:text-5xl">Écrivez-nous</h2>
          <Suspense>
            <ContactForms />
          </Suspense>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={0.1} className="overflow-hidden rounded-[2rem] shadow-card ring-1 ring-forest/8">
            <iframe
              title="Carte — Tunis"
              src="https://www.google.com/maps?q=Tunis,Tunisie&z=11&output=embed"
              className="h-72 w-full grayscale-[40%] sepia-[15%]"
              loading="lazy"
            />
            <div className="flex items-center gap-3 bg-ivory p-5">
              <MapPin className="size-5 text-gold" />
              <div>
                <p className="font-semibold text-forest">{site.city}</p>
                <p className="text-xs text-muted">Livraison sur {site.area}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative overflow-hidden rounded-[2rem] bg-forest p-8 text-ivory">
            <div className="pattern-zellige absolute inset-0 opacity-50" />
            <div className="relative">
              <h3 className="text-3xl font-semibold text-ivory">Suivez-nous</h3>
              <p className="mt-2 text-sm text-ivory/70">Nos créations du jour, en coulisses et en photos.</p>
              <div className="mt-6 space-y-3">
                {socialLinks(site.socials).map(({ label, href, Icon, handle }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-2xl bg-ivory/5 p-3 ring-1 ring-ivory/10 transition hover:bg-gold hover:text-forest-deep"
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-ivory/10 group-hover:bg-forest group-hover:text-gold">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-sm font-semibold">{label}</span>
                    <span className="ml-auto truncate text-xs opacity-60">{handle}</span>
                  </a>
                ))}
              </div>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="size-5" /> Contactez-nous sur WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
