import { Info, Infinity as InfinityIcon } from "lucide-react"

export function InfoSection() {
  return (
    <section id="infos" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-8 sm:px-6 sm:py-12">
      <div className="rounded-[calc(var(--radius)+4px)] border border-accent/40 bg-accent/10 p-8 shadow-sm sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
          <div className="flex-shrink-0">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-md">
              <Info className="h-7 w-7" aria-hidden="true" />
            </span>
          </div>

          <div className="flex-1">
            <h2 className="text-2xl font-extrabold tracking-tight text-primary">Important</h2>
            <p className="mt-4 leading-relaxed text-foreground">
              Tous les logiciels, kits, modèles, fichiers, documents et outils sont fournis avec un{" "}
              <strong className="font-semibold text-primary">accès à vie</strong>.
            </p>
            <p className="mt-3 leading-relaxed text-foreground">
              Seule la durée d&apos;accès à la plateforme de formation est limitée, selon le kit choisi&nbsp;:
            </p>
            <ul className="mt-4 space-y-2.5">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-secondary" />
                <span className="text-foreground">
                  <strong className="font-semibold">Kit Professionnel</strong> : 3 mois d&apos;accès à la plateforme.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-secondary" />
                <span className="text-foreground">
                  <strong className="font-semibold">Kit Expert</strong> : 6 mois d&apos;accès à la plateforme.
                </span>
              </li>
            </ul>

            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-card p-4 shadow-sm">
              <InfinityIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-success" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-foreground">
                Même après l&apos;expiration de votre accès à la plateforme, vous conservez définitivement tous les
                logiciels, outils et documents qui vous ont été fournis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
