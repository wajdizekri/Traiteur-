"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarCheck, ChefHat, ChevronRight, MapPin, Send, Star } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { OliveBranch } from "@/components/icons/Ornaments";
import { QUOTE_HREF, site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

const features = [
  { icon: ChefHat, label: "Cuisine généreuse" },
  { icon: CalendarCheck, label: "Commandes planifiées" },
  { icon: MapPin, label: `Service à ${site.area}` },
];

export function HomeHero() {
  return (
    <section className="container-page pt-3 sm:pt-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-cream shadow-card">
        {/* Photo */}
        <motion.div
          initial={{ scale: 1.15, opacity: 0.4 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease }}
          className="absolute inset-0 -z-10 lg:left-[32%]"
        >
          <Image
            src="/images/hero-dish.jpg"
            alt="Salade méditerranéenne aux pois chiches et légumes frais"
            fill
            priority
            sizes="(min-width:1024px) 70vw, 100vw"
            className="object-cover"
          />
        </motion.div>
        {/* Overlays: dark on mobile, cream fade on desktop */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-deep/60 via-forest-deep/70 to-forest-deep/95 lg:hidden" />
        <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-cream from-35% via-cream/80 via-50% to-transparent to-75% lg:block" />
        <OliveBranch className="absolute top-6 left-6 hidden size-24 text-gold/40 lg:block" />

        <div className="grid min-h-[600px] items-center px-6 pt-20 pb-14 sm:px-12 lg:min-h-[620px] lg:grid-cols-2 lg:px-16 lg:pt-16">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="eyebrow mb-5"
            >
              <span className="h-px w-8 bg-gold" /> Traiteur à Tunis depuis plus de 10 ans
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease }}
              className="text-[2.9rem] leading-[0.98] font-semibold text-ivory sm:text-6xl lg:text-[4.6rem] lg:text-forest"
            >
              Le goût du partage, <span className="italic text-gold-light lg:text-olive">pour chaque occasion.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-6 max-w-md text-base leading-relaxed text-ivory/85 sm:text-lg lg:text-ink/75"
            >
              Traiteur à Tunis pour entreprises, écoles, événements et particuliers. Une cuisine tunisienne et
              méditerranéenne, préparée chaque jour avec des produits frais.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <LinkButton href={QUOTE_HREF} size="lg" variant="gold" className="lg:bg-forest lg:text-ivory lg:hover:bg-olive">
                <Send className="size-4 transition group-hover:translate-x-0.5 lg:text-gold" /> Demander un devis
              </LinkButton>
              <LinkButton href="/services" size="lg" variant="light" className="backdrop-blur lg:border-forest/25 lg:bg-ivory/70 lg:text-forest lg:hover:border-gold lg:hover:bg-ivory">
                Découvrir nos services <ChevronRight className="size-4 transition group-hover:translate-x-1" />
              </LinkButton>
            </motion.div>
          </div>

          {/* Floating badges on the photo (desktop) */}
          <div className="relative hidden h-full lg:block">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.7 }}
              className="absolute right-4 bottom-24 animate-float rounded-2xl bg-ivory/95 p-4 shadow-card backdrop-blur"
            >
              <div className="flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-1 font-serif text-2xl font-semibold text-forest">4,9 / 5</p>
              <p className="text-xs text-muted">Avis de nos clients</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.7 }}
              className="absolute top-16 right-24 animate-float rounded-2xl bg-forest/95 px-5 py-4 text-ivory shadow-card backdrop-blur [animation-delay:1.5s]"
            >
              <p className="font-serif text-3xl font-semibold text-gold">+1 200</p>
              <p className="text-xs text-ivory/75">repas servis chaque semaine</p>
            </motion.div>
          </div>
        </div>

        {/* Feature bar */}
        <div className="relative bg-forest text-ivory">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute -top-[39px] left-0 h-10 w-full text-forest" aria-hidden>
            <path d="M0 40C360 0 1080 0 1440 40Z" fill="currentColor" />
          </svg>
          <ul className="grid divide-y divide-ivory/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {features.map(({ icon: Icon, label }, i) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.12 }}
                className="flex items-center justify-center gap-3 px-6 py-5 text-sm font-medium"
              >
                <Icon className="size-6 text-gold" strokeWidth={1.6} />
                {label}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
