
export enum Recommendation {
  GO = 'GO',
  EXPLORE = 'EXPLORE FURTHER',
  NO_GO = 'NOT RECOMMENDED'
}

export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface AgentResult {
  agentName: string;
  agentId: string;
  score: number;
  summary: string;
  riskLevel: RiskLevel;
  keyRisks: string[];
  opportunities: string[];
  sources: { title: string; url: string }[];
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  queryType: 'drug' | 'disease';
  queryValue: string;
  overallScore: number;
  recommendation: Recommendation;
  rationale: string;
  agentResults: AgentResult[];
  weights: AnalysisWeights;
  userFeedback?: 'accurate' | 'inaccurate' | 'neutral';
}

export interface AnalysisWeights {
  science: number;
  clinical: number;
  ip: number;
  regulatory: number;
  market: number;
  safety: number;
}

export const DEFAULT_WEIGHTS: AnalysisWeights = {
  science: 25,
  clinical: 15,
  ip: 15,
  regulatory: 15,
  market: 20,
  safety: 10
};
