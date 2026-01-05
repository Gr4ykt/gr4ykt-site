"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ModeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  // Estado visual (controla el icono)
  const [uiDark, setUiDark] = React.useState(false)

  // Fuerza re-ejecutar animación cada click
  const [animTick, setAnimTick] = React.useState(0)

  React.useEffect(() => setMounted(true), [])

  // Sincroniza con el tema real (refresh / system / etc.)
  React.useEffect(() => {
    if (!mounted) return
    const isDarkNow = (resolvedTheme ?? theme) === "dark"
    setUiDark(isDarkNow)
  }, [mounted, resolvedTheme, theme])

  const toggleTheme = () => {
    const nextUiDark = !uiDark

    // 1) dispara animación SIEMPRE
    setAnimTick((t) => t + 1)

    // 2) cambia el estado visual inmediatamente
    setUiDark(nextUiDark)

    // 3) cambia el tema real
    setTheme(nextUiDark ? "dark" : "light")
  }

  if (!mounted) {
    return (
      <Button
        type="button"
        aria-label="Toggle theme"
        className="relative w-12 h-12 sm:w-14 sm:h-14 md:w-11 md:h-11 rounded-full"
      />
    )
  }

  return (
    <Button
      type="button"
      onClick={toggleTheme}
      aria-label={uiDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      className="relative w-12 h-12 sm:w-14 sm:h-14 md:w-11 md:h-11 rounded-full transition-transform duration-300 hover:scale-110 focus-visible:ring-2 focus-visible:ring-offset-2 shrink-0"
      style={{
        backgroundColor: "var(--btn-primary-bg)",
        color: "var(--btn-primary-text)",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
      }}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {/* SOL */}
        <div
          key={`sun-${animTick}`}
          className="absolute"
          style={{
            animation: `${uiDark ? "sunOut" : "sunIn"} 500ms ease both`,
          }}
        >
          <Sun className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
        </div>

        {/* LUNA */}
        <div
          key={`moon-${animTick}`}
          className="absolute"
          style={{
            animation: `${uiDark ? "moonIn" : "moonOut"} 500ms ease both`,
          }}
        >
          <Moon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
        </div>
      </div>

      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
