import axios, { AxiosInstance } from 'axios';

export interface AdaConfig {
  apiUrl?: string;
  apiKey?: string;
}

export interface AnalyzeResult {
  patterns: string[];
  intent: string | null;
  suggestions: string[];
}

export interface Pattern {
  id: string;
  domain: string;
  actions: string[];
}

export interface AutomateParams {
  [key: string]: any;
}

export interface AutomateResult {
  success: boolean;
  result?: any;
}

export class Ada {
  private client: AxiosInstance;

  constructor(config: AdaConfig = {}) {
    const apiUrl = config.apiUrl || process.env.ADA_API_URL || 'http://localhost:8080';

    this.client = axios.create({
      baseURL: apiUrl,
      headers: {
        'Content-Type': 'application/json',
        ...(config.apiKey && { 'Authorization': `Bearer ${config.apiKey}` })
      }
    });
  }

  /**
   * Analyze a webpage for patterns
   */
  async analyze(url: string, html?: string): Promise<AnalyzeResult> {
    const response = await this.client.post<AnalyzeResult>('/api/analyze', {
      url,
      html
    });
    return response.data;
  }

  /**
   * Get all saved patterns
   */
  async getPatterns(): Promise<Pattern[]> {
    const response = await this.client.get<Pattern[]>('/api/patterns');
    return response.data;
  }

  /**
   * Save a new pattern
   */
  async savePattern(pattern: Pattern): Promise<void> {
    await this.client.post('/api/patterns', pattern);
  }

  /**
   * Execute automation with a saved pattern
   */
  async automate(patternId: string, params: AutomateParams = {}): Promise<AutomateResult> {
    const response = await this.client.post<AutomateResult>('/api/automate', {
      pattern_id: patternId,
      params
    });
    return response.data;
  }

  /**
   * Health check
   */
  async health(): Promise<{ status: string; version: string }> {
    const response = await this.client.get('/health');
    return response.data;
  }
}

export default Ada;
