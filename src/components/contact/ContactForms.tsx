"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, FileText, Loader2, MessageSquare, Send } from "lucide-react";
import { services } from "@/data/services";
import { buttonClass } from "@/components/ui/Button";

type Tab = "contact" | "devis";

/** Visual-only forms: submitting simulates a send, nothing leaves the browser. */
export function ContactForms() {
  const params = useSearchParams();
  const [tab, setTab] = useState<Tab>(params.get("demande") === "devis" ? "devis" : "contact");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1200);
  };

  const switchTab = (t: Tab) => {
    setTab(t);
    setStatus("idle");
  };

  return (
    <div className="rounded-[2rem] bg-ivory p-6 shadow-card ring-1 ring-forest/8 sm:p-10">
      <div className="mb-8 grid grid-cols-2 gap-1 rounded-full bg-cream p-1.5" role="tablist">
        {(
          [
            { id: "contact", label: "Nous écrire", icon: MessageSquare },
            { id: "devis", label: "Demande de devis", icon: FileText },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => switchTab(t.id)}
            className={`relative flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition ${
              tab === t.id ? "text-ivory" : "text-forest hover:text-gold"
            }`}
          >
            {tab === t.id && <motion.span layoutId="form-tab" className="absolute inset-0 rounded-full bg-forest" />}
            <t.icon className="relative size-4" />
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="py-14 text-center"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.1 }}
              className="mx-auto grid size-20 place-items-center rounded-full bg-gold/15 text-gold"
            >
              <CheckCircle2 className="size-10" />
            </motion.span>
            <h3 className="mt-6 text-3xl font-semibold">Merci, votre demande est bien envoyée !</h3>
            <p className="mx-auto mt-3 max-w-sm text-muted">
              Notre équipe vous recontacte sous 24 h. <br />
              <span className="text-xs">(Démonstration : aucune donnée n’a été transmise.)</span>
            </p>
            <button type="button" onClick={() => setStatus("idle")} className={buttonClass("outline", "md", "mt-8")}>
              Envoyer une autre demande
            </button>
          </motion.div>
        ) : (
          <motion.form
            key={tab}
            initial={{ opacity: 0, x: tab === "devis" ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onSubmit={submit}
            className="grid gap-5 sm:grid-cols-2"
          >
            <Field label="Nom complet" placeholder="Votre nom" />
            <Field label="Téléphone" placeholder="+216 .. ... ..." type="tel" />
            <Field label="Email" placeholder="vous@exemple.com" type="email" className="sm:col-span-2" />

            {tab === "devis" && (
              <>
                <div>
                  <label className="label">Type de prestation</label>
                  <select className="field" defaultValue="">
                    <option value="" disabled>
                      Choisir un service
                    </option>
                    {services.map((s) => (
                      <option key={s.slug}>{s.title}</option>
                    ))}
                    <option>Autre demande</option>
                  </select>
                </div>
                <Field label="Société / organisation" placeholder="Optionnel" />
                <Field label="Date souhaitée" type="date" />
                <Field label="Nombre de personnes" type="number" placeholder="Ex. 50" />
                <div className="sm:col-span-2">
                  <span className="label">Budget par personne</span>
                  <div className="flex flex-wrap gap-2">
                    {["< 20 DT", "20 – 35 DT", "35 – 50 DT", "> 50 DT"].map((b) => (
                      <label key={b} className="cursor-pointer">
                        <input type="radio" name="budget" className="peer sr-only" />
                        <span className="block rounded-full border border-forest/15 px-4 py-2 text-sm text-forest transition peer-checked:border-forest peer-checked:bg-forest peer-checked:text-ivory hover:border-gold">
                          {b}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </>
            )}

            {tab === "contact" && <Field label="Sujet" placeholder="L’objet de votre message" className="sm:col-span-2" />}

            <div className="sm:col-span-2">
              <label className="label">{tab === "devis" ? "Détails de votre projet" : "Message"}</label>
              <textarea
                rows={5}
                className="field resize-none"
                placeholder={tab === "devis" ? "Lieu, horaires, menu souhaité, régimes particuliers…" : "Votre message…"}
              />
            </div>

            <label className="flex items-start gap-3 text-xs text-muted sm:col-span-2">
              <input type="checkbox" className="mt-0.5 size-4 accent-forest" />
              J’accepte d’être recontacté(e) par Traiteur Abou Youssef au sujet de ma demande.
            </label>

            <div className="sm:col-span-2">
              <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "lg", "w-full sm:w-auto disabled:opacity-70")}>
                {status === "sending" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Envoi en cours…
                  </>
                ) : (
                  <>
                    <Send className="size-4 text-gold transition group-hover:translate-x-0.5" />
                    {tab === "devis" ? "Envoyer ma demande de devis" : "Envoyer le message"}
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, className = "", ...props }: { label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label className="label">{label}</label>
      <input className="field" {...props} />
    </div>
  );
}
