'use client';
import React, { useState } from 'react';
import { MODEL_CATALOG } from '../lib/models';
import { AnimatedCurrency } from './AnimatedCurrency';

interface Props {
  shareOpen: boolean;
  shareUrl: string;
  shareLoading: boolean;
  onCloseShare: () => void;
  drawerOpen: boolean;
  onCloseDrawer: () => void;
  catalogOpen: boolean;
  onCloseCatalog: () => void;
  annualizedSavings: number;
  workloadCount: number;
}

export function ReportModals({ shareOpen, shareUrl, shareLoading, onCloseShare, drawerOpen, onCloseDrawer, catalogOpen, onCloseCatalog, annualizedSavings, workloadCount }: Props) {
  const [copied, setCopied] = useState(false);
  const [leadEmail, setLeadEmail] = useState('');
  const [leadSent, setLeadSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadEmail.trim()) return;
    setSubmitting(true);
    try {
      await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: leadEmail, annualizedSavings, workloadCount }) });
      setLeadSent(true);
    } finally { setSubmitting(false); }
  };

  return (
    <>
      {shareOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs'>
          <div className='animate-enter w-full max-w-md rounded-2xl border border-[#E6E4DF] bg-white p-6 shadow-xl'>
            <div className='flex items-center justify-between'><h3 className='text-base font-semibold'>Share Live Savings Snapshot</h3><button onClick={onCloseShare} className='text-sm text-[#5C626A]'>✕</button></div>
            <p className='mt-1 text-xs text-[#5C626A]'>Saved to TokenTrim backend. Anyone with this URL can inspect your sequential waterfall.</p>
            <div className='mt-4 flex items-center gap-2 rounded-xl border border-[#E6E4DF] bg-[#FAF9F6] p-2.5'>
              <code className='flex-1 truncate font-mono text-xs'>{shareLoading ? 'Generating link...' : shareUrl}</code>
              <button disabled={shareLoading} onClick={() => { navigator.clipboard?.writeText(shareUrl); setCopied(true); }} className='rounded-lg bg-[#111315] px-3 py-1.5 text-xs font-medium text-white disabled:opacity-50'>{copied ? 'Copied!' : 'Copy Link'}</button>
            </div>
            {!shareLoading && shareUrl && (<a href={shareUrl} target='_blank' rel='noreferrer' className='mt-3 inline-block font-mono text-xs font-medium text-emerald-700 underline'>Open live report in new tab →</a>)}
          </div>
        </div>
      )}
      {drawerOpen && (
        <div className='fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs'>
          <div className='animate-enter flex h-full w-full max-w-md flex-col justify-between border-l border-[#E6E4DF] bg-white p-6 shadow-2xl'>
            <div>
              <div className='flex items-center justify-between border-b border-[#F0EEE9] pb-4'>
                <div><h3 className='text-base font-semibold'>Email Executive Savings Brief</h3><p className='text-xs text-[#5C626A]'>Receive the itemized breakdown and onboarding credit.</p></div>
                <button onClick={() => { onCloseDrawer(); setLeadSent(false); }} className='text-sm text-[#5C626A]'>✕</button>
              </div>
              {leadSent ? (
                <div className='mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-xs text-emerald-950'>
                  <div className='font-semibold'>Executive Brief Dispatched</div>
                  <p className='mt-1'>Saved audit brief (<AnimatedCurrency value={annualizedSavings} />/yr savings) for <span className='font-mono font-semibold'>{leadEmail}</span>.</p>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className='mt-6 space-y-4'>
                  <div><label className='block text-xs font-medium text-[#5C626A]'>Work Email</label><input type='email' required value={leadEmail} onChange={(e) => setLeadEmail(e.target.value)} placeholder='cto@company.com' className='mt-1 w-full rounded-xl border border-[#E6E4DF] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-emerald-600' /></div>
                  <button type='submit' disabled={submitting} className='w-full rounded-xl bg-emerald-600 py-3 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50'>{submitting ? 'Saving...' : 'Send Savings Report'}</button>
                </form>
              )}
            </div>
            <p className='font-mono text-[11px] text-[#5C626A]'>Powered by TokenTrim Engine v1.0 • Dec 2026 Verified Rates</p>
          </div>
        </div>
      )}
      {catalogOpen && (
        <div className='fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs'>
          <div className='animate-enter flex h-full w-full max-w-2xl flex-col border-l border-[#E6E4DF] bg-white p-6 shadow-2xl'>
            <div className='flex items-center justify-between border-b border-[#F0EEE9] pb-4'>
              <div><h3 className='text-base font-semibold'>Verified Dec 2026 Model Catalog ({MODEL_CATALOG.length} Models)</h3><p className='text-xs text-[#5C626A]'>Rates per 1M tokens (Input / Cached Input / Output) and Batch API support.</p></div>
              <button onClick={onCloseCatalog} className='text-sm text-[#5C626A]'>✕</button>
            </div>
            <div className='mt-4 flex-1 overflow-y-auto'>
              <table className='w-full text-left text-xs'>
                <thead className='border-b border-[#E6E4DF] font-mono text-[11px] text-[#5C626A]'><tr><th className='py-2'>Provider / Model</th><th className='py-2'>Tier</th><th className='py-2'>In / Cached / Out</th><th className='py-2'>Batch</th></tr></thead>
                <tbody className='divide-y divide-[#F0EEE9]'>
                  {MODEL_CATALOG.map((m) => (<tr key={m.id}><td className='py-2.5 font-medium'>{m.provider} — {m.name}</td><td className='py-2.5 font-mono uppercase text-[11px]'>{m.tier}</td><td className='py-2.5 font-mono'>${m.inputPer1M} / ${m.cachedInputPer1M} / ${m.outputPer1M}</td><td className='py-2.5 font-mono'>{m.supportsBatch ? '50% Off' : 'No'}</td></tr>))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
