import Image from "next/image"
import { Sparkles, Infinity as InfinityIcon } from "lucide-react"

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-6rem] h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute right-0 top-32 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <div className="animate-fade-up flex justify-center">
          <Image
            src="/images/logo-digital-formart.png"
            alt="Logo Digital FormArt"
            width={112}
            height={112}
            className="h-24 w-24 object-contain sm:h-28 sm:w-28"
            priority
          />
        </div>

        <div
          className="animate-fade-up mt-6 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/15 px-4 py-1.5 text-sm font-semibold text-gold-foreground"
          style={{ animationDelay: "0.05s" }}
        >
          <InfinityIcon className="h-4 w-4" aria-hidden="true" />
          Logiciels et outils inclus à vie
        </div>

        <h1
          className="animate-fade-up mx-auto mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-tight tracking-tight text-primary sm:text-5xl"
          style={{ animationDelay: "0.1s" }}
        >
          Choisissez le Kit qui répond à vos objectifs
        </h1>

        <p
          className="animate-fade-up mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          style={{ animationDelay: "0.15s" }}
        >
          Accédez à des formations professionnelles sur les logiciels Sage, des outils prêts à l&apos;emploi et une
          bibliothèque complète de ressources comptables, fiscales et RH.
        </p>

        <div className="animate-fade-up mt-9 flex justify-center" style={{ animationDelay: "0.2s" }}>
          <a
            href="#tarifs"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-200 hover:scale-[1.04] hover:bg-secondary"
          >
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            Choisir mon Kit
          </a>
        </div>
      </div>
    </section>
  )
}
