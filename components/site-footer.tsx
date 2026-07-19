import Image from "next/image"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6">
        <div className="flex items-center gap-2.5">
          <Image
            src="/images/logo-digital-formart.png"
            alt="Logo Digital FormArt"
            width={36}
            height={36}
            className="h-9 w-9 object-contain"
          />
          <span className="text-sm font-bold text-primary">Digital FormArt — Software Kit</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 Centre de Formation Sage. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}
