"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Plus } from "lucide-react";
import { categories, dishes, type MenuCategory } from "@/data/menus";
import { QUOTE_HREF } from "@/data/site";

const tagStyles: Record<string, string> = {
  Signature: "bg-gold text-forest-deep",
  Végétarien: "bg-olive text-ivory",
  Traditionnel: "bg-forest text-gold",
  Nouveau: "bg-ivory text-forest",
};

/** Filterable dish grid (demo only: no real ordering). */
export function MenuExplorer() {
  const [active, setActive] = useState<MenuCategory | "tous">("tous");
  const [liked, setLiked] = useState<string[]>([]);
  const list = active === "tous" ? dishes : dishes.filter((d) => d.category === active);

  const toggleLike = (id: string) => setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  return (
    <div>
      <div className="-mx-5 mb-12 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0" role="tablist">
        {categories.map((c) => {
          const isActive = active === c.id;
          const count = c.id === "tous" ? dishes.length : dishes.filter((d) => d.category === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(c.id)}
              className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                isActive ? "text-ivory" : "bg-cream text-forest hover:bg-sand"
              }`}
            >
              {isActive && (
                <motion.span layoutId="menu-tab" className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <span className="relative flex items-center gap-2">
                {c.label}
                <span className={`rounded-full px-1.5 text-[0.65rem] ${isActive ? "bg-gold text-forest-deep" : "bg-ivory text-muted"}`}>{count}</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((d) => (
            <motion.article
              layout
              key={d.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35 }}
              className="group flex flex-col overflow-hidden rounded-3xl bg-ivory shadow-soft ring-1 ring-forest/8 transition-shadow duration-500 hover:shadow-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={d.image} alt={d.name} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                  {d.tags?.map((t) => (
                    <span key={t} className={`rounded-full px-2.5 py-1 text-[0.65rem] font-bold tracking-wider uppercase shadow-sm ${tagStyles[t]}`}>
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => toggleLike(d.id)}
                  aria-label="Ajouter aux favoris"
                  aria-pressed={liked.includes(d.id)}
                  className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-ivory/90 text-forest backdrop-blur transition hover:scale-110"
                >
                  <Heart className={`size-4 transition ${liked.includes(d.id) ? "fill-red-500 text-red-500" : ""}`} />
                </button>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl leading-tight font-semibold">{d.name}</h3>
                  <span className="shrink-0 font-serif text-xl font-semibold text-gold">{d.price}</span>
                </div>
                <div className="my-3 h-px bg-gradient-to-r from-gold/40 to-transparent" />
                <p className="flex-1 text-sm leading-relaxed text-muted">{d.description}</p>
                <Link
                  href={QUOTE_HREF}
                  className="mt-5 inline-flex items-center gap-2 self-start text-xs font-semibold tracking-wider text-forest uppercase transition hover:text-gold"
                >
                  <span className="grid size-7 place-items-center rounded-full bg-cream transition group-hover:bg-gold">
                    <Plus className="size-3.5" />
                  </span>
                  Inclure dans mon devis
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
