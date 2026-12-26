import { MODEL_CATALOG } from './models';
import { TaskComplexity, WorkloadItem } from './costEngine';

function findModel(keyword: string, fallbackIdx = 0): string {
  const k = keyword.toLowerCase();
  const hit = MODEL_CATALOG.find((m) => m.id.toLowerCase().includes(k) || m.name.toLowerCase().includes(k));
  return hit ? hit.id : (MODEL_CATALOG[fallbackIdx]?.id ?? MODEL_CATALOG[0].id);
}

export function getPresetPortfolios(): { label: string; tag: string; items: WorkloadItem[] }[] {
  return [
    {
      label: 'B2B SaaS Support + RAG',
      tag: '3 workloads',
      items: [
        { id: 'p1', name: 'Live Tier-1 Ticket Triage', modelId: findModel('opus', 0), monthlyRequests: 180000, avgInputTokens: 1200, avgOutputTokens: 180, complexity: 'simple', cacheableRatio: 0.45, isAsync: false, latencySensitive: true },
        { id: 'p2', name: 'Policy and Docs RAG Assistant', modelId: findModel('gpt-5', 0), monthlyRequests: 65000, avgInputTokens: 6500, avgOutputTokens: 450, complexity: 'medium', cacheableRatio: 0.80, isAsync: false, latencySensitive: true },
        { id: 'p3', name: 'Overnight Call Transcript Digest', modelId: findModel('gemini', 1), monthlyRequests: 30000, avgInputTokens: 4200, avgOutputTokens: 600, complexity: 'medium', cacheableRatio: 0.25, isAsync: true, latencySensitive: false },
      ],
    },
    {
      label: 'AI Coding and Agent Platform',
      tag: '2 workloads',
      items: [
        { id: 'p4', name: 'Multi-File Code Architecture', modelId: findModel('opus', 0), monthlyRequests: 45000, avgInputTokens: 9000, avgOutputTokens: 1400, complexity: 'complex', cacheableRatio: 0.75, isAsync: false, latencySensitive: true },
        { id: 'p5', name: 'PR Lint and Commit Tagging', modelId: findModel('4o', 1), monthlyRequests: 220000, avgInputTokens: 1800, avgOutputTokens: 120, complexity: 'simple', cacheableRatio: 0.50, isAsync: true, latencySensitive: false },
      ],
    },
    {
      label: 'E-Commerce Catalog Ops',
      tag: '2 workloads',
      items: [
        { id: 'p6', name: 'Nightly SKU Attribute Extraction', modelId: findModel('gpt-5', 0), monthlyRequests: 300000, avgInputTokens: 1600, avgOutputTokens: 320, complexity: 'simple', cacheableRatio: 0.35, isAsync: true, latencySensitive: false },
        { id: 'p7', name: 'Buyer Shopping Concierge', modelId: findModel('sonnet', 1), monthlyRequests: 95000, avgInputTokens: 2400, avgOutputTokens: 380, complexity: 'medium', cacheableRatio: 0.60, isAsync: false, latencySensitive: true },
      ],
    },
  ];
}

export function parsePlainEnglishToWorkloads(text: string): WorkloadItem[] {
  const clauses = text.split(/\band\b|\bplus\b|,|;|\n/i).map((c) => c.trim()).filter((c) => c.length > 4);
  const source = clauses.length > 0 ? clauses : [text];
  return source.map((clause, idx) => {
    const lower = clause.toLowerCase();
    let modelId = findModel('gpt-5', 0);
    if (lower.includes('opus')) modelId = findModel('opus', 0);
    else if (lower.includes('sonnet')) modelId = findModel('sonnet', 1);
    else if (lower.includes('haiku')) modelId = findModel('haiku', 2);
    else if (lower.includes('argon') || lower.includes('gemini 4')) modelId = findModel('argon', 1);
    else if (lower.includes('gemini')) modelId = findModel('gemini', 1);
    else if (lower.includes('mistral')) modelId = findModel('mistral', 1);
    else if (lower.includes('deepseek')) modelId = findModel('deepseek', 1);
    else if (lower.includes('groq') || lower.includes('llama')) modelId = findModel('groq', 1);
    else if (lower.includes('mini')) modelId = findModel('mini', 2);
    else if (lower.includes('4o')) modelId = findModel('4o', 1);

    const numMatch = lower.match(/(\d+(?:\.\d+)?)\s*(k|m|million|thousand)?/);
    let monthlyRequests = 50000;
    if (numMatch) {
      const raw = parseFloat(numMatch[1]);
      const unit = numMatch[2] || '';
      if (unit.startsWith('m')) monthlyRequests = Math.round(raw * 1000000);
      else if (unit.startsWith('k') || unit.startsWith('t')) monthlyRequests = Math.round(raw * 1000);
      else if (raw >= 500) monthlyRequests = Math.round(raw);
    }

    let complexity: TaskComplexity = 'medium';
    if (/tag|classif|sort|extract|triage|simple|faq|support/.test(lower)) complexity = 'simple';
    else if (/code|architect|reason|legal|math|complex|research/.test(lower)) complexity = 'complex';

    const isAsync = /nightly|overnight|batch|async|offline|report|digest|catalog/.test(lower);
    const cacheableRatio = /rag|doc|policy|system prompt|cache|context/.test(lower) ? 0.75 : 0.35;
    const cleanName = clause.replace(/^we\s+(run|have|process|send)\s+/i, '').slice(0, 44);

    return {
      id: 'nlp-' + Date.now() + '-' + idx,
      name: cleanName.charAt(0).toUpperCase() + cleanName.slice(1) || 'Workload #' + (idx + 1),
      modelId,
      monthlyRequests,
      avgInputTokens: complexity === 'complex' ? 5500 : complexity === 'medium' ? 2600 : 1100,
      avgOutputTokens: complexity === 'complex' ? 1100 : complexity === 'medium' ? 420 : 160,
      complexity,
      cacheableRatio,
      isAsync,
      latencySensitive: !isAsync,
    };
  });
}
