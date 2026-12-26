'use client';
import React from 'react';
import { MODEL_CATALOG } from '../lib/models';
import { TaskComplexity, WorkloadItem, WorkloadOptimization } from '../lib/costEngine';

interface Props {
  workload: WorkloadItem;
  opt?: WorkloadOptimization;
  canRemove: boolean;
  onUpdate: (id: string, patch: Partial<WorkloadItem>) => void;
  onRemove: (id: string) => void;
}

export function WorkloadCard({ workload: w, opt, canRemove, onUpdate, onRemove }: Props) {
  const downgraded = opt && opt.currentModel.id !== opt.recommendedModel.id;
  const batchUnsupported = w.isAsync && opt && !opt.recommendedModel.supportsBatch;

  return (
    <div className='card-lift rounded-2xl border border-[#E6E4DF] bg-white p-5'>
      <div className='flex flex-wrap items-start justify-between gap-3 border-b border-[#F0EEE9] pb-4'>
        <div className='min-w-[200px] flex-1'>
          <input type='text' value={w.name} onChange={(e) => onUpdate(w.id, { name: e.target.value })} className='w-full bg-transparent text-sm font-semibold text-[#111315] outline-none focus:underline' />
          <div className='mt-1.5 flex flex-wrap items-center gap-2'>
            {downgraded ? (
              <span className='rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-800'>
                Routed: {opt.currentModel.name} → {opt.recommendedModel.name}
              </span>
            ) : (
              <span className='rounded-md border border-stone-200 bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-medium text-stone-700'>
                {w.complexity === 'complex' ? 'Frontier Locked • Quality Guardrail' : 'Optimal Model Kept'}
              </span>
            )}
            {batchUnsupported && (
              <span className='rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] text-amber-800'>Provider lacks Batch API</span>
            )}
          </div>
        </div>
        <div className='flex items-center gap-3'>
          <div className='text-right'>
            <div className='text-[11px] text-[#5C626A]'>Net Monthly</div>
            <div className='font-mono text-sm font-semibold text-emerald-700'>${opt ? opt.finalWithMeterlineCost.toLocaleString('en-US', { maximumFractionDigits: 0 }) : 0}</div>
          </div>
          {canRemove && (
            <button onClick={() => onRemove(w.id)} className='rounded-lg p-1.5 text-xs text-[#5C626A] hover:bg-stone-100 hover:text-red-600' title='Remove'>✕</button>
          )}
        </div>
      </div>

      <div className='mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2'>
        <div>
          <label className='block text-[11px] font-medium text-[#5C626A]'>Current Provider and Model</label>
          <select value={w.modelId} onChange={(e) => onUpdate(w.id, { modelId: e.target.value })} className='mt-1 w-full rounded-xl border border-[#E6E4DF] bg-[#FAF9F6] px-3 py-2 text-xs font-medium outline-none focus:border-emerald-600'>
            {MODEL_CATALOG.map((m) => (
              <option key={m.id} value={m.id}>{m.provider} — {m.name} (${m.inputPer1M}/${m.outputPer1M} per 1M)</option>
            ))}
          </select>
        </div>
        <div>
          <label className='block text-[11px] font-medium text-[#5C626A]'>Task Complexity Guardrail</label>
          <div className='mt-1 grid grid-cols-3 gap-1 rounded-xl border border-[#E6E4DF] bg-[#FAF9F6] p-1'>
            {(['simple', 'medium', 'complex'] as TaskComplexity[]).map((lvl) => (
              <button key={lvl} type='button' onClick={() => onUpdate(w.id, { complexity: lvl })} className={'rounded-lg py-1 text-xs font-medium capitalize transition ' + (w.complexity === lvl ? 'bg-[#111315] text-white shadow-2xs' : 'text-[#5C626A] hover:text-[#111315]')}>{lvl}</button>
            ))}
          </div>
        </div>
      </div>

      <div className='mt-4 grid grid-cols-3 gap-3'>
        <div>
          <label className='block text-[11px] font-medium text-[#5C626A]'>Monthly Requests</label>
          <input type='number' min={0} step={5000} value={w.monthlyRequests} onChange={(e) => onUpdate(w.id, { monthlyRequests: Math.max(0, Number(e.target.value)) })} className='mt-1 w-full rounded-xl border border-[#E6E4DF] bg-[#FAF9F6] px-3 py-1.5 font-mono text-xs outline-none focus:border-emerald-600' />
        </div>
        <div>
          <label className='block text-[11px] font-medium text-[#5C626A]'>Avg Input Tokens</label>
          <input type='number' min={0} step={100} value={w.avgInputTokens} onChange={(e) => onUpdate(w.id, { avgInputTokens: Math.max(0, Number(e.target.value)) })} className='mt-1 w-full rounded-xl border border-[#E6E4DF] bg-[#FAF9F6] px-3 py-1.5 font-mono text-xs outline-none focus:border-emerald-600' />
        </div>
        <div>
          <label className='block text-[11px] font-medium text-[#5C626A]'>Avg Output Tokens</label>
          <input type='number' min={0} step={50} value={w.avgOutputTokens} onChange={(e) => onUpdate(w.id, { avgOutputTokens: Math.max(0, Number(e.target.value)) })} className='mt-1 w-full rounded-xl border border-[#E6E4DF] bg-[#FAF9F6] px-3 py-1.5 font-mono text-xs outline-none focus:border-emerald-600' />
        </div>
      </div>

      <div className='mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0EEE9] pt-3.5'>
        <div className='min-w-[210px] flex-1'>
          <div className='flex justify-between text-[11px]'>
            <span className='font-medium text-[#5C626A]'>Prompt Cacheable Share</span>
            <span className='font-mono font-semibold text-[#111315]'>{Math.round(w.cacheableRatio * 100)}{'%'}</span>
          </div>
          <input type='range' min={0} max={90} step={5} value={Math.round(w.cacheableRatio * 100)} onChange={(e) => onUpdate(w.id, { cacheableRatio: Number(e.target.value) / 100 })} className='mt-1.5 h-1.5 w-full cursor-pointer accent-emerald-600' />
        </div>
        <label className='flex cursor-pointer items-center gap-2 rounded-xl border border-[#E6E4DF] bg-[#FAF9F6] px-3 py-2 text-xs font-medium'>
          <input type='checkbox' checked={w.isAsync} onChange={(e) => onUpdate(w.id, { isAsync: e.target.checked, latencySensitive: !e.target.checked })} className='h-3.5 w-3.5 accent-emerald-600' />
          Async / Overnight Batch
        </label>
      </div>
    </div>
  );
}
