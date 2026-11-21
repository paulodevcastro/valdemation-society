const API_BASE_URL = '/api/v1'

export async function getApiHealth(): Promise<{ status: string; database: string }> {
  const response = await fetch(`${API_BASE_URL}/health`)
  if (!response.ok) {
    throw new Error(`API health check failed with status ${response.status}`)
  }
  return response.json() as Promise<{ status: string; database: string }>
}
