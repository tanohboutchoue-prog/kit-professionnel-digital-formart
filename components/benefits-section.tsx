import { Gift, GraduationCap, Laptop, FolderOpen, Wrench, FileCheck, TrendingUp } from "lucide-react"

const benefits = [
  { icon: GraduationCap, title: "Formations professionnelles", desc: "Des parcours complets animés par des experts Sage." },
  { icon: Laptop, title: "Logiciels inclus", desc: "Des logiciels prêts à installer, à vous pour toujours." },
  { icon: FolderOpen, title: "Documents professionnels", desc: "Plus de 80 documents comptables, fiscaux et RH." },
  { icon: Wrench, title: "Assistance à l'installation", desc: "Un accompagnement pas à pas pour bien démarrer." },
  { icon: FileCheck, title: "Ressources prêtes à l'emploi", desc: "Modèles, dossiers et fichiers immédiatement utilisables." },
  { icon: TrendingUp, title: "Accompagnement pédagogique", desc: "Un suivi pensé pour votre montée en compétences." },
]

export function BenefitsSection() {
  return (
    <section id="avantages" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
      <div className="overflow-hidden rounded-[calc(var(--radius)+8px)] bg-primary px-6 py-12 shadow-xl sm:px-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-foreground/10">
            <Gift className="h-7 w-7 text-primary-foreground" aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl">
            Pourquoi choisir nos formations&nbsp;?
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl bg-card/95 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/12 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-foreground">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
