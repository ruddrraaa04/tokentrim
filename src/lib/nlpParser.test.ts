import { describe, expect, it } from 'vitest';
import { getPresetPortfolios, parsePlainEnglishToWorkloads } from './nlpParser';
import { optimizeWorkloads } from './costEngine';
import { getReportById, saveReport } from './reportStore';

describe('NLP Parser & Report Persistence', () => {
  it('parses multi-clause plain-English workloads accurately', () => {
    const items = parsePlainEnglishToWorkloads('180k support tickets on Claude Opus and 40k nightly digests on Gemini');
    expect(items).toHaveLength(2);
    expect(items[0].monthlyRequests).toBe(180000);
    expect(items[0].complexity).toBe('simple');
    expect(items[1].isAsync).toBe(true);
  });
  it('detects high cache ratio for RAG context', () => {
    const [item] = parsePlainEnglishToWorkloads('50k policy RAG queries on GPT-5.4');
    expect(item.cacheableRatio).toBe(0.75);
  });
  it('provides 3 valid preset portfolios', () => {
    const presets = getPresetPortfolios();
    expect(presets).toHaveLength(3);
    expect(presets[0].items.length).toBeGreaterThan(0);
  });
  it('persists and retrieves a saved report snapshot by ID', () => {
    const items = getPresetPortfolios()[0].items;
    const report = optimizeWorkloads(items);
    const saved = saveReport('Test Audit', items, report);
    const loaded = getReportById(saved.id);
    expect(loaded?.id).toBe(saved.id);
    expect(loaded?.report.totalWithMeterlineMonthly).toBe(report.totalWithMeterlineMonthly);
  });
});
