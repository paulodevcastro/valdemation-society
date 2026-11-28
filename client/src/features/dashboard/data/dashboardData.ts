export type MetricIconName = 'visits' | 'posts' | 'comments' | 'users'

export type ActivityMetric = {
  label: string
  icon: MetricIconName
}

export type VisitsByDay = {
  name: string
  visits: number
  readers: number
}

export type EngagementByTopic = {
  name: string
  posts: number
  comments: number
}

export type EngagementTrend = {
  name: string
  comments: number
  reactions: number
}

export const activityMetrics: ActivityMetric[] = [
  { label: 'Acessos no mês', icon: 'visits' },
  { label: 'Postagens publicadas', icon: 'posts' },
  { label: 'Comentários', icon: 'comments' },
  { label: 'Internautas ativos', icon: 'users' },
]

export const visitsByDay: VisitsByDay[] = []
export const engagementByTopic: EngagementByTopic[] = []
export const engagementTrend: EngagementTrend[] = []
