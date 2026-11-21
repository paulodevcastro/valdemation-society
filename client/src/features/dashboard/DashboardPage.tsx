import './DashboardPage.css'

const setupAreas = [
  {
    title: 'Conteúdo editorial',
    description: 'Publicações, imagens e organização do conteúdo.',
    status: 'Próxima etapa',
  },
  {
    title: 'Globo histórico',
    description: 'Acontecimentos geográficos com linha do tempo.',
    status: 'Planejado',
  },
  {
    title: 'Comunidade',
    description: 'Contas, comentários e ferramentas de moderação.',
    status: 'Planejado',
  },
]

export function DashboardPage() {
  return (
    <section className="dashboard-page" id="dashboard">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Bem-vindo à fundação do projeto</p>
          <h1>Valde Wiki</h1>
          <p className="page-description">
            A estrutura inicial está pronta para receber as próximas
            funcionalidades da plataforma.
          </p>
        </div>
        <span className="foundation-label">Fase 1 · Fundação</span>
      </div>

      <div className="setup-notice" role="status">
        <span className="notice-icon" aria-hidden="true">
          i
        </span>
        <p>
          Este painel é apenas a base visual. Autenticação, métricas e gestão de
          conteúdo serão implementadas nas próximas etapas.
        </p>
      </div>

      <div className="section-heading">
        <div>
          <h2>Áreas do projeto</h2>
          <p>Estrutura planejada para a evolução da plataforma.</p>
        </div>
      </div>

      <div className="setup-grid">
        {setupAreas.map((area) => (
          <article className="setup-card" key={area.title}>
            <div className="card-icon" aria-hidden="true">
              {area.title === 'Globo histórico'
                ? '◎'
                : area.title === 'Comunidade'
                  ? '◌'
                  : '▤'}
            </div>
            <span className="card-status">{area.status}</span>
            <h3>{area.title}</h3>
            <p>{area.description}</p>
          </article>
        ))}
      </div>

      <footer className="dashboard-footer">React · Node.js · PostgreSQL</footer>
    </section>
  )
}
