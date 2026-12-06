import { ArrowRight } from "lucide-react";
import { HomeHero } from "@/components/home/HomeHero";
import { ServiceCards } from "@/components/home/ServiceCards";
import { BusinessBanner, Intro, Process, SpecialtiesMarquee, StatsBand, Testimonials } from "@/components/home/HomeSections";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Gallery } from "@/components/ui/Gallery";
import { LinkButton } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { gallery } from "@/data/menus";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="container-page pt-24 pb-10">
        <SectionHeading eyebrow="Nos services" title="Nos services" subtitle="Une offre complète pour tous vos besoins, du déjeuner d'équipe au mariage." />
        <ServiceCards />
        <div className="mt-12 text-center">
          <LinkButton href="/services" variant="outline">
            Voir le détail de nos prestations <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </LinkButton>
        </div>
      </section>

      <BusinessBanner />
      <Intro />
      <StatsBand />
      <Process />
      <SpecialtiesMarquee />

      <section className="container-page py-24">
        <SectionHeading eyebrow="Galerie" title="Nos créations en images" subtitle="Un aperçu de nos tables, buffets et plats signatures." />
        <Gallery images={gallery} />
        <div className="mt-10 text-center">
          <LinkButton href="/menus">
            Découvrir nos menus <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </LinkButton>
        </div>
      </section>

      <Testimonials />
      <CtaBanner />
    </>
  );
}
