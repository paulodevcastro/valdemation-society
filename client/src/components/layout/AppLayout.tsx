import { useState } from 'react'
import type { ReactNode } from 'react'
import './AppLayout.css'

const navigationItems = [
  { label: 'Dashboard', isAvailable: true },
  { label: 'Postagens', isAvailable: false },
  { label: 'O Globo', isAvailable: false },
  { label: 'Internautas', isAvailable: false },
  { label: 'Sobre', isAvailable: false },
]

type AppLayoutProps = {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const renderNavigationItems = (onNavigate?: () => void) =>
    navigationItems.map(({ label, isAvailable }, index) =>
      isAvailable ? (
        <a
          className="navigation-link is-active"
          href="#dashboard"
          aria-current="page"
          key={label}
          onClick={onNavigate}
        >
          {label}
        </a>
      ) : (
        <span
          className="navigation-link is-disabled"
          aria-disabled="true"
          key={label}
        >
          {label}
          {index > 0 && <span className="coming-soon">Em breve</span>}
        </span>
      ),
    )

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Valde Wiki, início">
          <span className="brand-mark" aria-hidden="true">
            V
          </span>
          <strong>Valde Wiki</strong>
        </a>

        <nav className="desktop-navigation" aria-label="Navegação principal">
          {renderNavigationItems()}
        </nav>

        <div className="topbar-actions">
          <span className="version-badge">v0.1.0 · Fundação</span>
          <button
            aria-controls="mobile-navigation"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="mobile-menu-button"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {isMobileMenuOpen && (
        <>
          <button
            aria-label="Fechar menu"
            className="mobile-menu-backdrop"
            onClick={() => setIsMobileMenuOpen(false)}
            type="button"
          />
          <aside
            aria-label="Menu de navegação"
            className="mobile-sidebar"
            id="mobile-navigation"
          >
            <p className="mobile-sidebar-heading">Navegação</p>
            <nav aria-label="Navegação móvel">
              {renderNavigationItems(() => setIsMobileMenuOpen(false))}
            </nav>
          </aside>
        </>
      )}

      <main className="app-content">{children}</main>
    </div>
  )
}
