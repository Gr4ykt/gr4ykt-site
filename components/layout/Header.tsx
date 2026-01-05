import { ModeToggle } from "../ThemeToggle"

export default function Header() {
  return (
    <header className="fixed top-5 left-0 right-0 z-50">
      {/* Contenedor flotante */}
      <div className="mx-auto w-fit">
        <nav
            className="
              header-nav
              flex items-center gap-7
              px-6 py-3
              rounded-2xl
              bg-background/30 backdrop-blur-md
            "
            style={{ boxShadow: "var(--header-shadow)" }}
          >
          {/* Links centrados */}
          <a href="#" className="link-button">
            home
          </a>
          <a href="#" className="link-button">
            features
          </a>
          <a href="#" className="link-button">
            pricing
          </a>
          <a href="#" className="link-button">
            blog
          </a>

          {/* Separador opcional */}
          <span className="h-5 w-px bg-foreground/15" />

          <ModeToggle />
        </nav>
      </div>
    </header>
  )
}
