import type { ReactNode } from 'react'
import './AppLayout.css'

const navigationItems = [
  'Dashboard',
  'Postagens',
  'O Globo',
  'Internautas',
  'Sobre',
]

type AppLayoutProps = {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="Valde Wiki, início">
          <span className="brand-mark" aria-hidden="true">
            V
          </span>
          <span>
            <strong>Valde Wiki</strong>
            <small>Conhecimento em movimento</small>
          </span>
        </a>

        <nav className="main-navigation" aria-label="Navegação principal">
          {navigationItems.map((item, index) => {
            const content = (
              <>
                <span className="navigation-indicator" aria-hidden="true" />
                {item}
                {index > 0 && <span className="coming-soon">Em breve</span>}
              </>
            )

            return index === 0 ? (
              <a
                className="navigation-link is-active"
                href="#dashboard"
                aria-current="page"
                key={item}
              >
                {content}
              </a>
            ) : (
              <span className="navigation-link" aria-disabled="true" key={item}>
                {content}
              </span>
            )
          })}
        </nav>

        <div className="sidebar-footer">
          <span className="status-dot" aria-hidden="true" />
          Estrutura inicial do projeto
        </div>
      </aside>

      <div className="app-content">
        <header className="topbar">
          <span>Painel administrativo</span>
          <span className="version-badge">v0.1.0 · Fundação</span>
        </header>
        <main>{children}</main>
      </div>
    </div>
  )
}
