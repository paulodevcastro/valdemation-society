import { lazy, Suspense } from 'react'
import { MetricIcon } from './components/MetricIcon'
import { activityMetrics } from './data/dashboardData'
import './DashboardPage.css'

const DashboardCharts = lazy(() =>
  import('./components/DashboardCharts').then(({ DashboardCharts }) => ({
    default: DashboardCharts,
  })),
)

export function DashboardPage() {
  return (
    <section className="dashboard-page" aria-labelledby="dashboard-title">
      <header className="dashboard-heading">
        <div>
          <h1 id="dashboard-title">Valdemation Society</h1>
          <p className="dashboard-description">
            Acompanhe a atividade e o engajamento da comunidade.
          </p>
        </div>
        <span className="dashboard-period">Aguardando integração</span>
      </header>

      <section className="metrics-grid" aria-label="Resumo do período">
        {activityMetrics.map((metric) => (
          <article className="metric-card" key={metric.label}>
            <div className="metric-topline">
              <span className="metric-icon" aria-hidden="true">
                <MetricIcon name={metric.icon} />
              </span>
              <span className="metric-status">Aguardando dados</span>
            </div>
            <p className="metric-value" aria-label="Sem dados disponíveis">
              —
            </p>
            <h2>{metric.label}</h2>
          </article>
        ))}
      </section>

      <Suspense
        fallback={
          <p className="charts-loading" role="status">
            Carregando visualizações...
          </p>
        }
      >
        <DashboardCharts />
      </Suspense>
    </section>
  )
}
