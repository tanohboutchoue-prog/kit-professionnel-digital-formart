"use client"

import { useEffect } from "react"
import { toast } from "sonner"

export function WelcomeToast() {
  useEffect(() => {
    const timer = setTimeout(() => {
      toast.success("Accès à vie inclus", {
        description: "Logiciels, outils et documents sont à vous pour toujours.",
        duration: 6000,
      })
    }, 1200)
    return () => clearTimeout(timer)
  }, [])

  return null
}
