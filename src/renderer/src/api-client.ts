import type { Campaign, CampaignEvent, HostedRecipient } from './types'

// API Client for Electron app to communicate with backend
const env = (import.meta as ImportMeta & { env?: ImportMetaEnv }).env ?? {}
const DEFAULT_API_URL = env.VITE_API_URL || 'http://localhost:3000/api'
const API_TOKEN = env.VITE_API_TOKEN || 'dev-token-12345'

interface ApiOptions<TBody = unknown> {
  method?: string
  body?: TBody
}

type HealthResponse = {
  status?: string
  database?: {
    status?: string
  }
}

function friendlyApiError(message: string): string {
  const text = String(message || '').trim()

  if (text.includes('P1001') || text.includes("Can't reach database server")) {
    return 'Backend database unavailable'
  }

  if (text.includes('Failed to validate API token') || text.includes('Invalid token')) {
    return 'Backend authentication failed'
  }

  return text
}

export class ApiClient {
  private apiUrl: string
  private apiToken: string

  constructor(apiUrl: string = DEFAULT_API_URL, apiToken: string = API_TOKEN) {
    this.apiUrl = apiUrl
    this.apiToken = apiToken
  }

  private async request<TResponse = unknown, TBody = unknown>(endpoint: string, options: ApiOptions<TBody> = {}): Promise<TResponse> {
    const url = `${this.apiUrl}${endpoint}`
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.apiToken}`
    }

    const response = await fetch(url, {
      method: options.method || 'GET',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined
    })

    if (!response.ok) {
      let message = `API error: ${response.status}`

      try {
        const error = await response.json()
        message = error.error || message
      } catch {
        // Ignore JSON parsing errors and fall back to the HTTP status text.
      }

      throw new Error(friendlyApiError(message))
    }

    return response.json()
  }

  async getHealth(): Promise<HealthResponse> {
    const baseUrl = this.apiUrl.replace(/\/api\/?$/, '')
    const response = await fetch(`${baseUrl}/health`)
    if (!response.ok) {
      throw new Error(`Health check failed: ${response.status}`)
    }
    return response.json() as Promise<HealthResponse>
  }

  // Campaigns
  async createCampaign(campaign: Partial<Campaign>) {
    return this.request('/campaigns', {
      method: 'POST',
      body: campaign
    })
  }

  async getCampaigns() {
    return this.request<Partial<Campaign>[]>('/campaigns')
  }

  async getCampaign(id: string) {
    return this.request<Partial<Campaign>>(`/campaigns/${id}`)
  }

  async updateCampaign(id: string, campaign: Partial<Campaign>) {
    return this.request(`/campaigns/${id}`, {
      method: 'PUT',
      body: campaign
    })
  }

  async addRecipients(campaignId: string, recipients: HostedRecipient[]) {
    return this.request(`/campaigns/${campaignId}/recipients`, {
      method: 'POST',
      body: { recipients }
    })
  }

  async sendTestEmail(campaignId: string, testEmail: string, override?: Partial<Campaign>) {
    return this.request(`/campaigns/${campaignId}/send-test`, {
      method: 'POST',
      body: { testEmail, override }
    })
  }

  async sendCampaign(campaignId: string, override?: Partial<Campaign>) {
    return this.request(`/campaigns/${campaignId}/send`, {
      method: 'POST',
      body: { override }
    })
  }

  async getCampaignEvents(campaignId: string) {
    return this.request<CampaignEvent[]>(`/campaigns/${campaignId}/events`)
  }

  // Tokens
  async generateToken(name: string) {
    return this.request('/tokens/generate', {
      method: 'POST',
      body: { name }
    })
  }

  async getTokens() {
    return this.request('/tokens')
  }

  async revokeToken(id: string) {
    return this.request(`/tokens/${id}`, {
      method: 'DELETE'
    })
  }
}

export const apiClient = new ApiClient()
