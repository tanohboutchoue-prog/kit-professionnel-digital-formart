"use client"

import { Check, Star, Clock, Infinity as InfinityIcon } from "lucide-react"
import { toast } from "sonner"
import { PURCHASE_LINKS } from "@/lib/config"

const essentialFeatures = [
  "Accès à la plateforme pendant 3 mois",
  "Logiciel Sage 100 Comptabilité",
  "Logiciel Sage Paie & RH",
  "Logiciel Sage États Financiers & Fiscalité",
  "Logiciel Sage Gestion Commerciale",
  "Logiciel Sage Immobilisations",
  "Logiciel Sage Gestion de Trésorerie",
  "Logiciel Sage Gestion de Caisse Décentralisée",
  "Assistance à l'installation des logiciels",
  "2 progiciels Excel de gestion de la paie",
  "Formation E-Impôts",
  "Formation E-CNPS",
  "Formation FNE (PowerPoint)",
  "Fichiers Comptables et Paie RH déjà paramétrés",
  "Procédure d'accès à la plateforme",
  "Plan comptable OHADA au format Excel",
  "82 documents professionnels : Comptabilité, Fiscalité, Ressources Humaines, Audit, Contrôle de gestion, Codes Générales des Impôts (2020 à 2025)",
]


const expertFeatures = [
  "Tout le contenu du Kit Professionnel",
  "Accès à la plateforme pendant 6 mois",
  "Formation complète Microsoft Office (Excel, Word, PowerPoint, Access)",
  "Logiciel Sage 100C Comptabilité",
  "Accès à vie à toutes les vidéos de formation disponibles sur la plateforme",
]

export function PricingSection() {
  const handleBuy = (pack: "essential" | "expert") => {
    const label = pack === "essential" ? "Kit Professionnel" : "Kit Expert"
    toast.success(`Redirection vers le ${label}`, {
      description: "Ouverture de la page d'achat dans un nouvel onglet.",
    })
  }

  return (
    <section id="tarifs" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
          Nos Kits de formation
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          Un accès à vie aux logiciels, outils et documents. Seule la durée d&apos;accès à la plateforme de formation varie selon
          votre pack.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        {/* Essential Pack */}
        <div className="order-2 flex h-full flex-col rounded-[calc(var(--radius)+4px)] border border-border bg-card p-8 shadow-[0_10px_40px_-20px_rgba(18,58,125,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_-20px_rgba(18,58,125,0.35)] lg:order-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-secondary">
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span className="rounded-full bg-accent/10 px-3 py-1">Accès plateforme de formation 3 mois</span>
          </div>

          <h3 className="mt-5 text-2xl font-bold text-foreground">Kit Professionnel</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Idéal pour les étudiants, débutants et professionnels souhaitant apprendre les logiciels Sage essentiels.
          </p>

          <div className="mt-6 flex flex-col gap-1">
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-extrabold tracking-tight text-primary">13 500</span>
              <span className="text-lg font-semibold text-muted-foreground">FCFA</span>
            </div>
            <p className="text-sm text-muted-foreground">
              au lieu de <span className="line-through">50 000 FCFA</span>
            </p>
          </div>

          <a
            href={PURCHASE_LINKS.essential}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleBuy("essential")}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full border-2 border-primary bg-transparent px-6 py-3.5 text-base font-semibold text-primary transition-all duration-200 hover:scale-[1.02] hover:bg-primary hover:text-primary-foreground"
          >
            Profitez de l'offre
          </a>

          <ul className="mt-8 space-y-3">
            {essentialFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-success/15">
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                </span>
                <span className="text-sm leading-relaxed text-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Expert Pack */}
        <div className="relative order-1 flex h-full flex-col rounded-[calc(var(--radius)+4px)] border-2 border-primary bg-card p-8 shadow-[0_20px_60px_-20px_rgba(18,58,125,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_70px_-20px_rgba(18,58,125,0.55)] lg:order-2 lg:scale-[1.03]">
          <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 text-sm font-bold text-gold-foreground shadow-md">
            <Star className="h-4 w-4 fill-current" aria-hidden="true" />
            Le plus populaire
          </div>

          <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-secondary">
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span className="rounded-full bg-secondary/10 px-3 py-1">Accès plateforme de formation 6 mois</span>
          </div>

          <h3 className="mt-5 text-2xl font-bold text-foreground">Kit Expert</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Le pack le plus complet pour maîtriser Sage et Microsoft Office.
          </p>

          <div className="mt-6 flex flex-col gap-1">
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-extrabold tracking-tight text-primary">30 000</span>
              <span className="text-lg font-semibold text-muted-foreground">FCFA</span>
            </div>
            <p className="text-sm text-muted-foreground">
              au lieu de <span className="line-through">100 000 FCFA</span>
            </p>
          </div>

          <a
            href={PURCHASE_LINKS.expert}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleBuy("expert")}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-200 hover:scale-[1.02] hover:bg-secondary"
          >
            Profitez de l'offre
          </a>

          <ul className="mt-8 space-y-3">
            {expertFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/15">
                  <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium leading-relaxed text-foreground">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center gap-2 rounded-2xl bg-gold/10 px-4 py-3 text-sm font-semibold text-gold-foreground">
            <InfinityIcon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
            Accès à vie aux logiciels et ressources inclus
          </div>
        </div>
      </div>
    </section>
  )
}
