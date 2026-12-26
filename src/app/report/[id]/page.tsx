import React, { Suspense } from 'react';
import Link from 'next/link';
import { getReportById } from '../../../lib/reportStore';



async function ReportContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const saved = getReportById(id);
  if (!saved) {
    return (
      <div className='flex min-h-screen flex-col items-center justify-center p-6 text-center'>
        <h1 className='text-xl font-semibold'>Audit Snapshot Not Found</h1>
        <p className='mt-1 text-xs text-[#5C626A]'>This report ID may have expired or does not exist.</p>
        <Link href='/' className='mt-4 rounded-xl bg-[#111315] px-4 py-2 text-xs font-medium text-white'>Back to TokenTrim Calculator</Link>
      </div>
    );
  }
  const { report } = saved;
  const pctOff = report.totalBaselineMonthly > 0 ? Math.round((report.totalWithMeterlineSavingsMonthly / report.totalBaselineMonthly) * 100) : 0;
  return (
    <div className='min-h-screen bg-[#FAF9F6] pb-16 text-[#111315]'>
      <header className='border-b border-[#E6E4DF] bg-white px-6 py-4'>
        <div className='mx-auto flex max-w-5xl items-center justify-between'>
          <div><span className='font-mono text-xs text-emerald-700'>VERIFIED AUDIT SNAPSHOT • {saved.id.toUpperCase()}</span><h1 className='text-lg font-semibold'>{saved.title}</h1></div>
          <Link href='/' className='rounded-xl bg-[#111315] px-4 py-2 text-xs font-medium text-white'>Open Interactive Optimizer</Link>
        </div>
      </header>
      <main className='mx-auto max-w-5xl space-y-6 px-6 pt-8'>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
          <div className='rounded-2xl border border-[#E6E4DF] bg-white p-5'><div className='text-xs text-[#5C626A]'>Baseline Monthly</div><div className='mt-1 font-mono text-2xl font-bold'>${report.totalBaselineMonthly.toLocaleString()}/mo</div></div>
          <div className='rounded-2xl border border-[#E6E4DF] bg-white p-5'><div className='text-xs text-[#5C626A]'>Self-Serve Optimized</div><div className='mt-1 font-mono text-2xl font-bold'>${report.totalSelfServeOptimizedMonthly.toLocaleString()}/mo</div></div>
          <div className='rounded-2xl border-2 border-emerald-600 bg-emerald-50 p-5'><div className='text-xs font-semibold text-emerald-900'>With Meterline (20% Off)</div><div className='mt-1 font-mono text-2xl font-bold text-emerald-950'>${report.totalWithMeterlineMonthly.toLocaleString()}/mo</div><div className='mt-1 font-mono text-xs font-semibold text-emerald-800'>{pctOff}% off • ${report.annualizedSavingsWithMeterline.toLocaleString()}/yr saved</div></div>
        </div>
        <div className='rounded-2xl border border-[#E6E4DF] bg-white p-6'>
          <h2 className='mb-4 text-sm font-semibold'>Endpoint Optimization Breakdown ({report.workloads.length} Workloads)</h2>
          <div className='space-y-3'>
            {report.workloads.map((w) => (
              <div key={w.workloadId} className='flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F0EEE9] bg-[#FAF9F6] px-4 py-3 text-xs'>
                <div><div className='font-semibold'>{w.workloadName}</div><div className='font-mono text-[11px] text-[#5C626A]'>{w.currentModel.name} → {w.recommendedModel.name}</div></div>
                <div className='font-mono text-right'><span className='mr-3 text-[#5C626A] line-through'>${w.baselineMonthlyCost.toLocaleString()}</span><span className='font-semibold text-emerald-700'>${w.finalWithMeterlineCost.toLocaleString()}/mo</span></div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function SharedReportPage(props: { params: Promise<{ id: string }> }) { return React.createElement(Suspense, { fallback: 'Loading report...' }, React.createElement(ReportContent, props)); }
