export type ModelTier = "frontier" | "mid" | "budget";
export type ProviderName = "OpenAI" | "Anthropic" | "Google Gemini" | "Mistral" | "DeepSeek" | "Groq";

export interface ModelSpec {
  id: string;
  provider: ProviderName;
  name: string;
  tier: ModelTier;
  inputPer1M: number;
  outputPer1M: number;
  cachedInputPer1M: number;
  supportsBatch: boolean;
  supportsCaching: boolean;
  contextWindow: number;
  qualityScore: number;
  sourceUrl: string;
}

export const MODEL_CATALOG: ModelSpec[] = [
  {
    "id": "openai/gpt-5.4",
    "provider": "OpenAI",
    "name": "GPT-5.4",
    "tier": "frontier",
    "inputPer1M": 2.5,
    "outputPer1M": 15,
    "cachedInputPer1M": 0.25,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 1000000,
    "qualityScore": 94,
    "sourceUrl": "https://openai.com/api/pricing/"
  },
  {
    "id": "openai/gpt-4o",
    "provider": "OpenAI",
    "name": "GPT-4o",
    "tier": "mid",
    "inputPer1M": 2.5,
    "outputPer1M": 10,
    "cachedInputPer1M": 1.25,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 128000,
    "qualityScore": 86,
    "sourceUrl": "https://openai.com/api/pricing/"
  },
  {
    "id": "openai/gpt-4o-mini",
    "provider": "OpenAI",
    "name": "GPT-4o mini",
    "tier": "budget",
    "inputPer1M": 0.15,
    "outputPer1M": 0.6,
    "cachedInputPer1M": 0.075,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 128000,
    "qualityScore": 76,
    "sourceUrl": "https://openai.com/api/pricing/"
  },
  {
    "id": "anthropic/claude-opus-5.6",
    "provider": "Anthropic",
    "name": "Claude Opus 5.6",
    "tier": "frontier",
    "inputPer1M": 4,
    "outputPer1M": 20,
    "cachedInputPer1M": 0.2,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 1000000,
    "qualityScore": 95,
    "sourceUrl": "https://platform.claude.com/docs/en/about-claude/pricing"
  },
  {
    "id": "anthropic/claude-sonnet-5.6",
    "provider": "Anthropic",
    "name": "Claude Sonnet 5.6",
    "tier": "mid",
    "inputPer1M": 2,
    "outputPer1M": 10,
    "cachedInputPer1M": 0.1,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 1000000,
    "qualityScore": 90,
    "sourceUrl": "https://platform.claude.com/docs/en/about-claude/pricing"
  },
  {
    "id": "anthropic/claude-haiku-5.5",
    "provider": "Anthropic",
    "name": "Claude Haiku 5.5",
    "tier": "budget",
    "inputPer1M": 0.1,
    "outputPer1M": 0.5,
    "cachedInputPer1M": 0.01,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 1000000,
    "qualityScore": 79,
    "sourceUrl": "https://platform.claude.com/docs/en/about-claude/pricing"
  },
  {
    "id": "google/gemini-4-argon",
    "provider": "Google Gemini",
    "name": "Gemini 4 Argon",
    "tier": "frontier",
    "inputPer1M": 4,
    "outputPer1M": 20,
    "cachedInputPer1M": 0.2,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 1000000,
    "qualityScore": 94,
    "sourceUrl": "https://ai.google.dev/gemini-api/docs/pricing"
  },
  {
    "id": "google/gemini-3.1-pro",
    "provider": "Google Gemini",
    "name": "Gemini 3.1 Pro",
    "tier": "mid",
    "inputPer1M": 2,
    "outputPer1M": 12,
    "cachedInputPer1M": 0.2,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 2000000,
    "qualityScore": 91,
    "sourceUrl": "https://ai.google.dev/gemini-api/docs/pricing"
  },
  {
    "id": "google/gemini-3.1-flash-lite",
    "provider": "Google Gemini",
    "name": "Gemini 3.1 Flash-Lite",
    "tier": "budget",
    "inputPer1M": 0.25,
    "outputPer1M": 1.5,
    "cachedInputPer1M": 0.025,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 1000000,
    "qualityScore": 78,
    "sourceUrl": "https://ai.google.dev/gemini-api/docs/pricing"
  },
  {
    "id": "mistral/magistral-medium",
    "provider": "Mistral",
    "name": "Magistral Medium",
    "tier": "frontier",
    "inputPer1M": 2,
    "outputPer1M": 5,
    "cachedInputPer1M": 0.2,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 128000,
    "qualityScore": 88,
    "sourceUrl": "https://mistral.ai/pricing"
  },
  {
    "id": "mistral/mistral-large-3",
    "provider": "Mistral",
    "name": "Mistral Large 3",
    "tier": "mid",
    "inputPer1M": 0.5,
    "outputPer1M": 1.5,
    "cachedInputPer1M": 0.05,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 262000,
    "qualityScore": 85,
    "sourceUrl": "https://mistral.ai/pricing"
  },
  {
    "id": "mistral/mistral-small-4",
    "provider": "Mistral",
    "name": "Mistral Small 4",
    "tier": "budget",
    "inputPer1M": 0.15,
    "outputPer1M": 0.6,
    "cachedInputPer1M": 0.015,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 128000,
    "qualityScore": 77,
    "sourceUrl": "https://mistral.ai/pricing"
  },
  {
    "id": "deepseek/deepseek-v4-pro",
    "provider": "DeepSeek",
    "name": "DeepSeek V4 Pro",
    "tier": "frontier",
    "inputPer1M": 1.32,
    "outputPer1M": 3.96,
    "cachedInputPer1M": 0.044,
    "supportsBatch": false,
    "supportsCaching": true,
    "contextWindow": 1000000,
    "qualityScore": 91,
    "sourceUrl": "https://api-docs.deepseek.com/quick_start/pricing/"
  },
  {
    "id": "deepseek/deepseek-v4.1-flash",
    "provider": "DeepSeek",
    "name": "DeepSeek V4.1 Flash",
    "tier": "mid",
    "inputPer1M": 0.3,
    "outputPer1M": 1.2,
    "cachedInputPer1M": 0.006,
    "supportsBatch": false,
    "supportsCaching": true,
    "contextWindow": 1000000,
    "qualityScore": 84,
    "sourceUrl": "https://api-docs.deepseek.com/quick_start/pricing/"
  },
  {
    "id": "deepseek/deepseek-chat",
    "provider": "DeepSeek",
    "name": "DeepSeek Chat",
    "tier": "budget",
    "inputPer1M": 0.14,
    "outputPer1M": 0.28,
    "cachedInputPer1M": 0.0028,
    "supportsBatch": false,
    "supportsCaching": true,
    "contextWindow": 1000000,
    "qualityScore": 80,
    "sourceUrl": "https://api-docs.deepseek.com/quick_start/pricing/"
  },
  {
    "id": "groq/gpt-oss-120b",
    "provider": "Groq",
    "name": "GPT-OSS 120B (Groq)",
    "tier": "frontier",
    "inputPer1M": 0.33,
    "outputPer1M": 0.71,
    "cachedInputPer1M": 0.17,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 128000,
    "qualityScore": 84,
    "sourceUrl": "https://groq.com/pricing"
  },
  {
    "id": "groq/gpt-oss-20b",
    "provider": "Groq",
    "name": "GPT-OSS 20B (Groq)",
    "tier": "mid",
    "inputPer1M": 0.17,
    "outputPer1M": 0.36,
    "cachedInputPer1M": 0.09,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 128000,
    "qualityScore": 77,
    "sourceUrl": "https://groq.com/pricing"
  },
  {
    "id": "groq/llama-3.1-8b-instant",
    "provider": "Groq",
    "name": "Llama 3.1 8B Instant",
    "tier": "budget",
    "inputPer1M": 0.05,
    "outputPer1M": 0.08,
    "cachedInputPer1M": 0.025,
    "supportsBatch": true,
    "supportsCaching": true,
    "contextWindow": 128000,
    "qualityScore": 68,
    "sourceUrl": "https://groq.com/pricing"
  }
];

export function getModelById(id: string): ModelSpec | undefined {
  return MODEL_CATALOG.find((m) => m.id === id);
}
