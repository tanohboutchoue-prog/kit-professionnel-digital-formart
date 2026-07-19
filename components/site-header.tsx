import Image from "next/image"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-card/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <Image
            src="/images/logo-digital-formart.png"
            alt="Logo Digital FormArt"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
            priority
          />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-tight text-primary sm:text-base">Digital FormArt</span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Software Kit
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#tarifs" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Tarifs
          </a>
          <a href="#avantages" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Avantages
          </a>
          <a href="#infos" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Informations
          </a>
        </nav>

        <a
          href="#tarifs"
          className="inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:scale-[1.03] hover:bg-secondary"
        >
          Choisir mon Pack
        </a>
      </div>
    </header>
  )
}
