"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, Send, X, ArrowRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { LinkButton } from "@/components/ui/Button";
import { navigation, QUOTE_HREF, site } from "@/data/site";
import { services } from "@/data/services";
import { socialLinks } from "@/components/icons/Social";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const close = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  return (
    <>
      {/* Top info bar */}
      <div className="hidden bg-forest-deep text-[0.72rem] text-ivory/75 md:block">
        <div className="container-page flex h-9 items-center justify-between">
          <p>
            Traiteur à {site.city} · Livraison sur {site.area}
          </p>
          <div className="flex items-center gap-5">
            <a href={site.phoneHref} className="flex items-center gap-1.5 transition hover:text-gold">
              <Phone className="size-3.5" /> {site.phone}
            </a>
            <span className="h-3 w-px bg-ivory/20" />
            <div className="flex items-center gap-3">
              {socialLinks(site.socials).map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="transition hover:text-gold">
                  <Icon className="size-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-ivory/90 shadow-soft backdrop-blur-xl" : "bg-ivory"
        }`}
      >
        <div className={`container-page flex items-center justify-between transition-all duration-500 ${scrolled ? "h-[72px]" : "h-[88px]"}`}>
          <Logo />

          {/* Desktop nav */}
          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) =>
              item.children ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-expanded={dropdownOpen}
                    className={`relative flex items-center gap-1 px-3.5 py-2 text-sm font-medium transition ${
                      isActive(item.href) ? "text-forest" : "text-ink/75 hover:text-forest"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className={`size-4 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
                    {isActive(item.href) && <ActiveBar />}
                  </Link>
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.22 }}
                        className="absolute top-full left-1/2 w-[420px] -translate-x-1/2 pt-3"
                      >
                        <div className="overflow-hidden rounded-2xl border border-forest/10 bg-ivory p-2 shadow-card">
                          {services.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              onClick={close}
                              className="group/item flex items-center gap-4 rounded-xl p-3 transition hover:bg-cream"
                            >
                              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-forest text-gold transition group-hover/item:bg-gold group-hover/item:text-forest">
                                <s.icon className="size-5" />
                              </span>
                              <span className="flex-1">
                                <span className="block font-serif text-lg leading-tight font-semibold text-forest">{s.title}</span>
                                <span className="text-xs text-muted">{s.excerpt.split(",")[0]}</span>
                              </span>
                              <ArrowRight className="size-4 -translate-x-1 text-gold opacity-0 transition group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            onClick={close}
                            className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-cream py-3 text-xs font-semibold tracking-wide text-forest uppercase transition hover:bg-sand"
                          >
                            Voir tous nos services <ArrowRight className="size-3.5" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className={`relative px-3.5 py-2 text-sm font-medium transition ${
                    isActive(item.href) ? "text-forest" : "text-ink/75 hover:text-forest"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && <ActiveBar />}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden lg:block">
            <LinkButton href={QUOTE_HREF} size="sm" className="px-5 py-2.5">
              <Send className="size-3.5 text-gold transition group-hover:translate-x-0.5" /> Demander un devis
            </LinkButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
            className="grid size-11 place-items-center rounded-full border border-forest/15 text-forest transition hover:border-gold lg:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              className="fixed inset-0 z-[60] bg-forest-deep/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              className="fixed inset-y-0 right-0 z-[70] flex w-[88%] max-w-sm flex-col bg-ivory shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-forest/10 px-6 py-5">
                <Logo />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Fermer le menu"
                  className="grid size-10 place-items-center rounded-full bg-cream text-forest"
                >
                  <X className="size-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-6 py-6">
                {navigation.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      className={`flex items-center justify-between border-b border-forest/8 py-4 font-serif text-2xl font-semibold ${
                        isActive(item.href) ? "text-gold" : "text-forest"
                      }`}
                    >
                      {item.label}
                      <ArrowRight className="size-4 text-gold" />
                    </Link>
                    {item.children && (
                      <div className="grid grid-cols-2 gap-2 py-3">
                        {item.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            onClick={close}
                            className="rounded-xl bg-cream px-3 py-2.5 text-xs font-medium text-forest"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>
              <div className="space-y-3 border-t border-forest/10 p-6">
                <LinkButton href={QUOTE_HREF} onClick={close} variant="gold" className="w-full">
                  <Send className="size-4" /> Demander un devis
                </LinkButton>
                <a
                  href={site.phoneHref}
                  className="flex items-center justify-center gap-2 text-sm font-semibold text-forest"
                >
                  <Phone className="size-4 text-gold" /> {site.phone}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function ActiveBar() {
  return (
    <motion.span
      layoutId="nav-active"
      className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-gold"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    />
  );
}
