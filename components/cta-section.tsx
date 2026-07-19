import { Phone, Rocket } from "lucide-react"
import { PURCHASE_LINKS } from "@/lib/config"

export function CtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="relative overflow-hidden rounded-[calc(var(--radius)+8px)] border border-border bg-card px-6 py-14 text-center shadow-lg sm:px-12">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
        </div>

        <h2 className="mx-auto max-w-2xl text-balance text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
          Prêt à développer vos compétences&nbsp;?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          Choisissez votre kit dès aujourd&apos;hui et accédez aux meilleures formations Sage, aux outils
          professionnels et aux ressources essentielles pour réussir votre carrière.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={PURCHASE_LINKS.contact}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-primary px-8 py-3.5 text-base font-semibold text-primary transition-all duration-200 hover:scale-[1.03] hover:bg-primary hover:text-primary-foreground sm:w-auto"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Contactez-nous
          </a>
          <a
            href="#tarifs"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-200 hover:scale-[1.03] hover:bg-secondary sm:w-auto"
          >
            <Rocket className="h-5 w-5" aria-hidden="true" />
            Commencer maintenant
          </a>
        </div>
      </div>
    </section>
  )
}
