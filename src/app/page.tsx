'use client';
import React, { useMemo, useState } from 'react';
import { MODEL_CATALOG } from '../lib/models';
import { WorkloadItem, optimizeWorkloads } from '../lib/costEngine';
import { getPresetPortfolios, parsePlainEnglishToWorkloads } from '../lib/nlpParser';
import { AnimatedCurrency } from '../components/AnimatedCurrency';
import { WorkloadCard } from '../components/WorkloadCard';
import { ReportModals } from '../components/ReportModals';

export default function TokenTrimPage() {
  const presets = useMemo(() => getPresetPortfolios(), []);
  const [activePreset, setActivePreset] = useState<string>(presets[0].label);
  const [workloads, setWorkloads] = useState<WorkloadItem[]>(presets[0].items);
  const [nlpInput, setNlpInput] = useState('');
  const [shareOpen, setShareOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [shareLoading, setShareLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);

  const report = useMemo(() => optimizeWorkloads(workloads), [workloads]);
  const totalPctSaved = report.totalBaselineMonthly > 0 ? Math.round((report.totalWithMeterlineSavingsMonthly / report.totalBaselineMonthly) * 100) : 0;
  const selfServePctSaved = report.totalBaselineMonthly > 0 ? Math.round((report.totalSelfServeSavingsMonthly / report.totalBaselineMonthly) * 100) : 0;

  const handleOpenShare = async () => {
    setShareOpen(true); setShareLoading(true);
    try {
      const res = await fetch('/api/reports', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: activePreset, workloads }) });
      const data = await res.json();
      setShareUrl(window.location.origin + '/report/' + data.id);
    } catch { setShareUrl(window.location.origin); } finally { setShareLoading(false); }
  };

  const handleDownloadBrief = () => {
    const md = ['# TokenTrim Executive Savings Brief (' + activePreset + ')', '', '- Baseline Monthly: $' + report.totalBaselineMonthly.toLocaleString(), '- Self-Serve Optimized: $' + report.totalSelfServeOptimizedMonthly.toLocaleString(), '- With Meterline (20% Off): $' + report.totalWithMeterlineMonthly.toLocaleString() + '/mo ($' + report.annualizedSavingsWithMeterline.toLocaleString() + '/yr saved)', '', '## Sequential Waterfall', '- Step A Smart Routing: -$' + report.combinedLevers.downgradeSavings.toLocaleString(), '- Step B Prompt Caching: -$' + report.combinedLevers.cachingSavings.toLocaleString(), '- Step C Async Batch (50%): -$' + report.combinedLevers.batchSavings.toLocaleString(), '- Step D Meterline 20% Off: -$' + report.combinedLevers.meterlineSavings.toLocaleString()].join(String.fromCharCode(10));
    const blob = new Blob([md], { type: 'text/markdown' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'tokentrim-savings-brief.md'; a.click();
  };

  const handleAnalyzeNlp = (e: React.FormEvent) => { e.preventDefault(); if (!nlpInput.trim()) return; setWorkloads(parsePlainEnglishToWorkloads(nlpInput)); setActivePreset('Custom Plain-English Stack'); };
  const updateWorkload = (id: string, patch: Partial<WorkloadItem>) => { setWorkloads((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w))); setActivePreset('Custom Portfolio'); };
  const addWorkload = () => { setWorkloads((prev) => [...prev, { id: 'w-' + Date.now(), name: 'New API Endpoint #' + (prev.length + 1), modelId: MODEL_CATALOG[0].id, monthlyRequests: 50000, avgInputTokens: 2000, avgOutputTokens: 350, complexity: 'medium', cacheableRatio: 0.4, isAsync: false, latencySensitive: true }]); setActivePreset('Custom Portfolio'); };
  const removeWorkload = (id: string) => setWorkloads((prev) => (prev.length > 1 ? prev.filter((w) => w.id !== id) : prev));

  const waterfall = [
    { step: 'Step A', title: 'Smart Model Routing', desc: 'Downgrades simple and medium tasks while locking complex frontier reasoning.', saved: report.combinedLevers.downgradeSavings },
    { step: 'Step B', title: 'Prompt Caching', desc: 'Discounts repeated system prompts and RAG context on post-routing spend.', saved: report.combinedLevers.cachingSavings },
    { step: 'Step C', title: 'Async Batch API (50% Off)', desc: 'Applies 50% batch pricing on async workloads where supported.', saved: report.combinedLevers.batchSavings },
    { step: 'Step D', title: 'Meterline Committed Discount (20%)', desc: 'Applied strictly to net post-optimization spend — zero double-counting.', saved: report.combinedLevers.meterlineSavings },
  ];
  return (
    <div className='min-h-screen pb-20'>
      <header className='sticky top-0 z-30 border-b border-[#E6E4DF] bg-[#FAF9F6]/90 backdrop-blur-md'>
        <div className='mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4'>
          <div className='flex items-center gap-3'>
            <div className='flex h-9 w-9 items-center justify-center rounded-xl bg-[#111315] font-mono text-sm font-bold text-white'>TT</div>
            <div>
              <div className='flex items-center gap-2.5'><span className='text-lg font-semibold tracking-tight'>TokenTrim</span><button type='button' onClick={() => setCatalogOpen(true)} className='inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-800 transition hover:bg-emerald-100'><span className='live-dot h-1.5 w-1.5 rounded-full bg-emerald-600' /> DEC 2026 • 6 PROVIDERS • 18 MODELS ↗</button></div>
              <p className='text-xs text-[#5C626A]'>LLM API Cost Optimizer and Sequential Savings Engine for Meterline</p>
            </div>
          </div>
          <div className='flex flex-wrap items-center gap-2'>
            <button onClick={handleDownloadBrief} className='rounded-xl border border-[#E6E4DF] bg-white px-3 py-2 text-xs font-medium text-[#111315] shadow-xs transition hover:border-stone-400'>Download .MD Brief</button>
            <button onClick={handleOpenShare} className='rounded-xl border border-[#E6E4DF] bg-white px-3.5 py-2 text-xs font-medium text-[#111315] shadow-xs transition hover:border-stone-400'>Share Report URL</button>
            <button onClick={() => setDrawerOpen(true)} className='rounded-xl bg-[#111315] px-4 py-2 text-xs font-medium text-white shadow-xs transition hover:bg-stone-800'>Email Executive Brief</button>
          </div>
        </div>
      </header>
      <main className='mx-auto max-w-7xl space-y-8 px-6 pt-8'>
        <section className='animate-enter rounded-2xl border border-[#E6E4DF] bg-white p-6 shadow-xs'>
          <div className='mb-3 flex flex-wrap items-center justify-between gap-2'><div><h1 className='text-base font-semibold tracking-tight'>Describe your LLM workloads in plain English</h1><p className='text-xs text-[#5C626A]'>Auto-detects models, token volumes, RAG caching ratios, and overnight batch eligibility.</p></div><span className='font-mono text-[11px] text-[#5C626A]'>Active: {activePreset}</span></div>
          <form onSubmit={handleAnalyzeNlp} className='flex flex-col gap-3 sm:flex-row'><input type='text' value={nlpInput} onChange={(e) => setNlpInput(e.target.value)} placeholder='e.g. We handle 180k support tickets on Claude Opus 5.6 and 40k nightly digests on Gemini 4 Argon' className='flex-1 rounded-xl border border-[#E6E4DF] bg-[#FAF9F6] px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:bg-white' /><button type='submit' className='rounded-xl bg-emerald-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-700'>Analyze Stack</button></form>
          <div className='mt-4 flex flex-wrap items-center gap-2'><span className='text-xs text-[#5C626A]'>Sample portfolios:</span>{presets.map((p) => (<button key={p.label} type='button' onClick={() => { setWorkloads(p.items); setActivePreset(p.label); }} className={'rounded-full border px-3 py-1 text-xs font-medium transition ' + (activePreset === p.label ? 'border-[#111315] bg-[#111315] text-white' : 'border-[#E6E4DF] bg-[#FAF9F6] text-[#111315] hover:border-stone-400')}>{p.label} ({p.tag})</button>))}</div>
        </section>
        <div className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
          <section className='animate-enter animate-enter-1 space-y-4 lg:col-span-7'>
            <div className='flex items-center justify-between'><div><h2 className='text-base font-semibold tracking-tight'>Production Workloads ({workloads.length})</h2><p className='text-xs text-[#5C626A]'>Adjust traffic, prompt caching, and latency sensitivity per endpoint.</p></div><button onClick={addWorkload} className='rounded-xl border border-[#E6E4DF] bg-white px-3.5 py-2 text-xs font-medium transition hover:border-stone-400'>+ Add Workload</button></div>
            {workloads.map((w, idx) => (<WorkloadCard key={w.id} workload={w} opt={report.workloads[idx]} canRemove={workloads.length > 1} onUpdate={updateWorkload} onRemove={removeWorkload} />))}
          </section>
          <aside className='animate-enter animate-enter-2 space-y-5 lg:col-span-5'>
            <div className='sticky top-24 space-y-5'>
              <div className='grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3'>
                <div className='rounded-2xl border border-[#E6E4DF] bg-white p-4 shadow-2xs'><div className='text-[11px] font-medium text-[#5C626A]'>Current Baseline</div><div className='mt-1 text-2xl font-bold tracking-tight'><AnimatedCurrency value={report.totalBaselineMonthly} /><span className='text-xs font-normal text-[#5C626A]'>/mo</span></div><div className='mt-1 font-mono text-[11px] text-[#5C626A]'>Unoptimized rates</div></div>
                <div className='rounded-2xl border border-[#E6E4DF] bg-white p-4 shadow-2xs'><div className='text-[11px] font-medium text-[#5C626A]'>Self-Serve Optimized</div><div className='mt-1 text-2xl font-bold tracking-tight'><AnimatedCurrency value={report.totalSelfServeOptimizedMonthly} /><span className='text-xs font-normal text-[#5C626A]'>/mo</span></div><div className='mt-1 font-mono text-[11px] font-medium text-emerald-700'>Saves {selfServePctSaved}% DIY</div></div>
                <div className='rounded-2xl border-2 border-emerald-600 bg-emerald-50/70 p-4 shadow-2xs'><div className='text-[11px] font-semibold text-emerald-900'>With Meterline (20% Off)</div><div className='mt-1 text-2xl font-bold tracking-tight text-emerald-950'><AnimatedCurrency value={report.totalWithMeterlineMonthly} /><span className='text-xs font-normal text-emerald-800'>/mo</span></div><div className='mt-1 font-mono text-[11px] font-semibold text-emerald-800'>{totalPctSaved}% off • <AnimatedCurrency value={report.annualizedSavingsWithMeterline} />/yr</div></div>
              </div>
              <div className='rounded-2xl border border-[#E6E4DF] bg-white p-5 shadow-xs'>
                <div className='flex items-center justify-between border-b border-[#F0EEE9] pb-3'><div><h3 className='text-sm font-semibold'>Sequential Savings Waterfall</h3><p className='text-[11px] text-[#5C626A]'>Compounds strictly on remaining spend</p></div><span className='rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-800'>ZERO DOUBLE-COUNTING</span></div>
                <div className='mt-4 space-y-4'>{waterfall.map((item) => { const pct = report.totalBaselineMonthly > 0 ? Math.min(100, Math.round((item.saved / report.totalBaselineMonthly) * 100)) : 0; return (<div key={item.step}><div className='flex items-baseline justify-between text-xs'><div><span className='mr-1.5 font-mono text-[11px] font-semibold text-emerald-700'>{item.step}</span><span className='font-medium'>{item.title}</span></div><span className='font-mono font-semibold text-emerald-700'>-<AnimatedCurrency value={item.saved} />/mo</span></div><div className='mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F0EEE9]'><div className='bar-spring h-full rounded-full bg-emerald-600' style={{ width: pct + '%' }} /></div><p className='mt-1 text-[11px] text-[#5C626A]'>{item.desc}</p></div>); })}</div>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <ReportModals shareOpen={shareOpen} shareUrl={shareUrl} shareLoading={shareLoading} onCloseShare={() => setShareOpen(false)} drawerOpen={drawerOpen} onCloseDrawer={() => setDrawerOpen(false)} catalogOpen={catalogOpen} onCloseCatalog={() => setCatalogOpen(false)} annualizedSavings={report.annualizedSavingsWithMeterline} workloadCount={workloads.length} />
    </div>
  );
}
