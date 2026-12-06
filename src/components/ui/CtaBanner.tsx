import Image from "next/image";
import { Send, Phone } from "lucide-react";
import { LinkButton } from "./Button";
import { Reveal } from "./Reveal";
import { OliveBranch } from "@/components/icons/Ornaments";
import { QUOTE_HREF, site } from "@/data/site";

type Props = {
  title?: string;
  text?: string;
  image?: string;
};

export function CtaBanner({
  title = "Un projet, un événement, une envie ?",
  text = "Parlez-nous de votre besoin : nous vous répondons sous 24 h avec une proposition sur mesure.",
  image = "/images/lunch-bowl.jpg",
}: Props) {
  return (
    <section className="container-page py-20">
      <Reveal className="relative grid overflow-hidden rounded-[2rem] bg-forest text-ivory shadow-card lg:grid-cols-[1.2fr_1fr]">
        <div className="pattern-zellige absolute inset-0 opacity-60" />
        <OliveBranch className="absolute -bottom-6 -left-6 size-40 text-gold/25" />
        <div className="relative z-10 p-8 sm:p-12 lg:p-14">
          <h2 className="text-4xl leading-tight font-semibold text-ivory sm:text-5xl">{title}</h2>
          <p className="mt-4 max-w-lg text-ivory/75">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href={QUOTE_HREF} variant="gold" size="lg">
              <Send className="size-4 transition group-hover:translate-x-0.5" /> Demander un devis
            </LinkButton>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:bg-ivory hover:text-forest"
            >
              <Phone className="size-4" /> {site.phone}
            </a>
          </div>
        </div>
        <div className="relative min-h-64 lg:min-h-full">
          <Image src={image} alt="" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest via-forest/20 to-transparent lg:bg-gradient-to-r" />
        </div>
      </Reveal>
    </section>
  );
}
