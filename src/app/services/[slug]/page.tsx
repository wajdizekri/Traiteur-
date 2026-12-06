import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Send } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { getService, services } from "@/data/services";
import { QUOTE_HREF } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  return { title: service?.title ?? "Service" };
}

export default async function ServiceDetailPage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title={service.title}
        subtitle={service.tagline}
        image={service.image}
        crumbs={[{ label: "Nos services", href: "/services" }, { label: service.shortTitle }]}
      >
        <LinkButton href={QUOTE_HREF} variant="gold" size="lg">
          <Send className="size-4" /> Demander un devis
        </LinkButton>
        <LinkButton href="/services" variant="light" size="lg">
          <ArrowLeft className="size-4 transition group-hover:-translate-x-1" /> Retour aux services
        </LinkButton>
      </PageHero>

      {/* Description + highlights */}
      <section className="container-page grid gap-14 py-24 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="eyebrow mb-4">
            <span className="h-px w-8 bg-gold" /> Présentation
          </p>
          <h2 className="text-4xl font-semibold sm:text-5xl">Un service pensé pour vous</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">{service.description}</p>
          <ul className="mt-8 space-y-4">
            {service.highlights.map((h) => (
              <li key={h} className="flex items-center gap-4 rounded-2xl bg-cream px-5 py-4 text-forest transition hover:translate-x-1">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-forest text-gold">
                  <Check className="size-4" strokeWidth={3} />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
          {service.gallery.map((src, i) => (
            <div key={src} className={`relative overflow-hidden rounded-3xl shadow-soft ${i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"}`}>
              <Image src={src} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover transition duration-700 hover:scale-110" />
            </div>
          ))}
        </Reveal>
      </section>

      {/* Formulas */}
      <section className="bg-forest py-24">
        <div className="container-page">
          <SectionHeading light eyebrow="Nos formules" title="Des formules claires et adaptables" subtitle="Tarifs indicatifs, ajustés selon le nombre de convives et vos envies." />
          <div className="grid gap-6 md:grid-cols-3">
            {service.formulas.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.1}>
                <div className={`flex h-full flex-col rounded-3xl p-8 transition duration-500 hover:-translate-y-2 ${i === 1 ? "bg-gold text-forest-deep" : "bg-ivory/5 text-ivory ring-1 ring-ivory/15"}`}>
                  {i === 1 && <span className="mb-4 self-start rounded-full bg-forest px-3 py-1 text-[0.65rem] font-bold tracking-widest text-gold uppercase">Populaire</span>}
                  <h3 className={`text-3xl font-semibold ${i === 1 ? "text-forest-deep" : "text-ivory"}`}>{f.name}</h3>
                  <p className={`mt-3 flex-1 text-sm ${i === 1 ? "text-forest/80" : "text-ivory/70"}`}>{f.detail}</p>
                  <p className={`mt-6 font-serif text-2xl font-semibold ${i === 1 ? "text-forest-deep" : "text-gold"}`}>{f.price}</p>
                  <Link
                    href={QUOTE_HREF}
                    className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition ${
                      i === 1 ? "bg-forest text-ivory hover:bg-olive" : "bg-ivory/10 text-ivory hover:bg-gold hover:text-forest-deep"
                    }`}
                  >
                    Choisir cette formule <ArrowRight className="size-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="container-page py-24">
        <SectionHeading eyebrow="À découvrir aussi" title="Nos autres services" />
        <div className="grid gap-6 md:grid-cols-3">
          {others.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08}>
              <Link href={`/services/${s.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-3xl shadow-soft">
                <Image src={s.image} alt={s.title} fill sizes="33vw" className="object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <s.icon className="mb-2 size-6 text-gold" />
                    <h3 className="text-2xl font-semibold text-ivory">{s.title}</h3>
                  </div>
                  <span className="grid size-10 place-items-center rounded-full bg-ivory/15 text-ivory backdrop-blur transition group-hover:bg-gold group-hover:text-forest">
                    <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner image={service.gallery[0]} />
    </>
  );
}
