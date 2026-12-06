import type { Metadata } from "next";
import Image from "next/image";
import { Info, Send } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MenuExplorer } from "@/components/menus/MenuExplorer";
import { Gallery } from "@/components/ui/Gallery";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { gallery } from "@/data/menus";
import { QUOTE_HREF } from "@/data/site";

export const metadata: Metadata = { title: "Nos menus" };

const featured = [
  { title: "Menu Tradition", items: ["Salade méchouia", "Chorba frik", "Riz djerbien au poulet", "Makroudh & thé à la menthe"], price: "35 DT", image: "/images/chicken-rice.jpg" },
  { title: "Menu Méditerranée", items: ["Bar à salades", "Pavé de saumon au citron", "Légumes rôtis", "Verrines fraise & crème"], price: "45 DT", image: "/images/salmon-pan.jpg" },
];

export default function MenusPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos menus"
        title="Une carte généreuse, aux saveurs de chez nous."
        subtitle="Cuisine tunisienne traditionnelle et inspirations méditerranéennes, préparées chaque jour avec des produits frais."
        image="/images/stew.jpg"
        crumbs={[{ label: "Nos menus" }]}
      >
        <LinkButton href="#carte" variant="gold" size="lg">
          Parcourir la carte
        </LinkButton>
        <LinkButton href={QUOTE_HREF} variant="light" size="lg">
          <Send className="size-4" /> Demander un devis
        </LinkButton>
      </PageHero>

      {/* Featured set menus */}
      <section className="container-page py-24">
        <SectionHeading eyebrow="Menus composés" title="Nos menus signatures" subtitle="Des menus complets, idéals pour vos événements et réceptions." />
        <div className="grid gap-8 lg:grid-cols-2">
          {featured.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.1}>
              <div className="group grid h-full overflow-hidden rounded-[2rem] bg-cream shadow-soft sm:grid-cols-2">
                <div className="relative min-h-60">
                  <Image src={m.image} alt={m.title} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
                </div>
                <div className="flex flex-col p-8">
                  <h3 className="text-3xl font-semibold">{m.title}</h3>
                  <ul className="mt-5 flex-1 space-y-3">
                    {m.items.map((it) => (
                      <li key={it} className="flex items-center gap-3 font-serif text-lg text-forest">
                        <span className="size-1.5 rotate-45 bg-gold" /> {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-end justify-between border-t border-forest/10 pt-5">
                    <p className="text-xs text-muted">
                      à partir de<br />
                      <span className="font-serif text-3xl font-semibold text-gold">{m.price}</span> / pers.
                    </p>
                    <LinkButton href={QUOTE_HREF} size="sm">Réserver</LinkButton>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* A la carte */}
      <section id="carte" className="scroll-mt-24 bg-ivory pb-24">
        <div className="container-page">
          <SectionHeading eyebrow="À la carte" title="Découvrez nos plats" subtitle="Filtrez par catégorie pour explorer notre sélection." />
          <MenuExplorer />
          <p className="mx-auto mt-10 flex max-w-xl items-center justify-center gap-2 text-center text-xs text-muted">
            <Info className="size-4 shrink-0 text-gold" /> Plats et tarifs donnés à titre d’exemple, en attente de validation.
          </p>
        </div>
      </section>

      <section className="bg-cream py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Galerie" title="L’art de la table" subtitle="Cliquez sur une photo pour l’agrandir." />
          <Gallery images={gallery} />
        </div>
      </section>

      <CtaBanner title="Composons votre menu ensemble" image="/images/mezze.jpg" />
    </>
  );
}
