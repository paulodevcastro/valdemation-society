import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import './AppLayout.css'

const navigationItems = [
  { label: 'Dashboard', to: '/admin' },
  { label: 'Postagens', to: '/postagens' },
  { label: 'Globo Histórico', to: '/globo' },
  { label: 'Internautas', to: '/internatuas' },
  { label: 'Sobre', to: '/sobre' },
]

export function AppLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const renderNavigationItems = () =>
    navigationItems.map(({ label, to }) => (
      <NavLink
        className={({ isActive }) =>
          isActive ? 'navigation-link is-active' : 'navigation-link'
        }
        end
        key={to}
        onClick={() => setIsMobileMenuOpen(false)}
        to={to}
      >
        {label}
      </NavLink>
    ))

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink
          aria-label="Valdemation Society, início"
          className="brand"
          to="/admin"
        >
          <strong className="brand-initials">V.S</strong>
        </NavLink>

        <nav className="desktop-navigation" aria-label="Navegação principal">
          {renderNavigationItems()}
        </nav>

        <div className="topbar-actions">
          <span className="version-badge">Área administrativa</span>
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
            <nav aria-label="Navegação móvel">{renderNavigationItems()}</nav>
          </aside>
        </>
      )}

      <main className="app-content">
        <Outlet />
      </main>
    </div>
  )
}
