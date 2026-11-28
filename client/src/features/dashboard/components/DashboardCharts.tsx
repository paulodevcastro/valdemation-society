import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  engagementByTopic,
  engagementTrend,
  visitsByDay,
} from '../data/dashboardData'

const axisProps = {
  axisLine: false,
  tickLine: false,
  tick: { className: 'chart-axis' },
}

const tooltipFormatter = (
  value: number | string | ReadonlyArray<number | string> | undefined,
) =>
  typeof value === 'number'
    ? value.toLocaleString('pt-BR')
    : String(value ?? '')

const tooltip = (
  <Tooltip
    contentStyle={{
      backgroundColor: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: '9px',
      boxShadow: '0 5px 18px rgb(38 35 31 / 10%)',
      fontSize: '12px',
    }}
    formatter={tooltipFormatter}
    labelStyle={{ color: 'var(--color-ink)', marginBottom: '4px' }}
  />
)

export function DashboardCharts() {
  return (
    <section className="analytics-grid" aria-label="Gráficos do dashboard">
      <article className="chart-card chart-card--wide">
        <header className="chart-heading">
          <h2>Acessos ao longo da semana</h2>
          <p>Compare o volume de acessos com o alcance estimado de pessoas.</p>
        </header>
        <div className="chart-definitions">
          <p>
            <strong>Visitas:</strong> total de acessos às páginas, incluindo
            retornos da mesma pessoa.
          </p>
          <p>
            <strong>Leitores únicos:</strong> pessoas distintas estimadas no
            período, contadas uma vez mesmo que retornem.
          </p>
        </div>
        <div className="chart-canvas">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              accessibilityLayer
              data={visitsByDay}
              margin={{ top: 8, right: 12, bottom: 0, left: -16 }}
            >
              <CartesianGrid
                stroke="var(--color-border)"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis dataKey="name" {...axisProps} />
              <YAxis {...axisProps} />
              {tooltip}
              <Legend />
              <Line
                type="monotone"
                dataKey="visits"
                name="Visitas"
                stroke="var(--color-primary)"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="readers"
                name="Leitores únicos"
                stroke="var(--color-accent)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="chart-empty-state">
          Os dados de acesso serão exibidos após a integração com o banco.
        </p>
      </article>

      <article className="chart-card">
        <header className="chart-heading">
          <h2>Conteúdos por tema</h2>
          <p>Publicações e comentários por categoria</p>
        </header>
        <div className="chart-canvas">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              accessibilityLayer
              data={engagementByTopic}
              margin={{ top: 8, right: 8, bottom: 0, left: -20 }}
            >
              <CartesianGrid
                stroke="var(--color-border)"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis dataKey="name" {...axisProps} />
              <YAxis {...axisProps} />
              {tooltip}
              <Legend />
              <Bar
                dataKey="posts"
                name="Postagens"
                fill="var(--color-primary)"
                radius={[5, 5, 0, 0]}
              />
              <Bar
                dataKey="comments"
                name="Comentários"
                fill="var(--color-highlight)"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="chart-empty-state">
          Os dados por tema serão exibidos após a criação das sessões de conteúdo
          e comunidade.
        </p>
      </article>

      <article className="chart-card">
        <header className="chart-heading">
          <h2>Engajamento mensal</h2>
          <p>Comentários e reações da comunidade</p>
        </header>
        <div className="chart-canvas">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              accessibilityLayer
              data={engagementTrend}
              margin={{ top: 8, right: 8, bottom: 0, left: -20 }}
            >
              <CartesianGrid
                stroke="var(--color-border)"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis dataKey="name" {...axisProps} />
              <YAxis {...axisProps} />
              {tooltip}
              <Legend />
              <Area
                type="monotone"
                dataKey="reactions"
                name="Reações"
                stroke="var(--color-primary)"
                fill="var(--color-primary)"
                fillOpacity={0.14}
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="comments"
                name="Comentários"
                stroke="var(--color-accent)"
                fill="var(--color-accent)"
                fillOpacity={0.18}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="chart-empty-state">
          Os dados de engajamento serão exibidos após a integração das sessões.
        </p>
      </article>
    </section>
  )
}
