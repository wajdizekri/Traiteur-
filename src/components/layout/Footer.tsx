import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { OliveBranch } from "@/components/icons/Ornaments";
import { socialLinks } from "@/components/icons/Social";
import { navigation, QUOTE_HREF, site } from "@/data/site";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-forest-deep text-ivory/75">
      <div className="pattern-zellige absolute inset-0 opacity-40" />
      <OliveBranch className="absolute -top-8 -right-8 size-56 text-gold/15" />

      <div className="container-page relative">
        {/* Newsletter / CTA strip */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-ivory/10 py-12 md:flex-row md:items-center">
          <div>
            <p className="eyebrow mb-2">
              <span className="h-px w-8 bg-gold" /> Restons en contact
            </p>
            <h3 className="font-serif text-3xl font-semibold text-ivory">Recevez nos menus de saison</h3>
          </div>
          <form className="flex w-full max-w-md gap-2" action="#" aria-label="Inscription newsletter (démonstration)">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="w-full rounded-full border border-ivory/15 bg-ivory/5 px-5 py-3 text-sm text-ivory outline-none placeholder:text-ivory/40 focus:border-gold"
            />
            <button
              type="button"
              className="grid size-12 shrink-0 place-items-center rounded-full bg-gold text-forest-deep transition hover:bg-gold-light"
              aria-label="S’inscrire"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs text-sm leading-relaxed">
              Une cuisine généreuse, tunisienne et méditerranéenne, pour les entreprises, les écoles et vos plus beaux
              événements à {site.city.split(",")[0]}.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks(site.socials).map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-ivory/15 text-ivory transition hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-forest-deep"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Navigation">
            {navigation.map((n) => (
              <FooterLink key={n.href} href={n.href}>
                {n.label}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Nos services">
            {services.map((s) => (
              <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                {s.title}
              </FooterLink>
            ))}
            <FooterLink href={QUOTE_HREF}>Demander un devis</FooterLink>
          </FooterCol>

          <FooterCol title="Contact">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" /> {site.area}
            </li>
            <li>
              <a href={site.phoneHref} className="flex gap-3 transition hover:text-gold">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={site.emailHref} className="flex gap-3 break-all transition hover:text-gold">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" /> {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold" /> {site.hours}
            </li>
          </FooterCol>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-ivory/10 py-6 text-xs text-ivory/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. Tous droits réservés.</p>
          <p>Maquette interactive — contenus et tarifs indicatifs</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-5 font-serif text-xl font-semibold text-ivory">{title}</h4>
      <ul className="space-y-3 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="inline-block transition hover:translate-x-1 hover:text-gold">
        {children}
      </Link>
    </li>
  );
}
