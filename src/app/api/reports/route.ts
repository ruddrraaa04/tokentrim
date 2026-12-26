import { NextResponse } from 'next/server';
import { optimizeWorkloads, WorkloadItem } from '../../../lib/costEngine';
import { saveReport } from '../../../lib/reportStore';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const workloads: WorkloadItem[] = Array.isArray(body.workloads) ? body.workloads : [];
    if (workloads.length === 0) return NextResponse.json({ error: 'At least one workload required' }, { status: 400 });
    const report = optimizeWorkloads(workloads);
    const saved = saveReport(body.title || 'LLM Cost Audit', workloads, report);
    return NextResponse.json({ id: saved.id, createdAt: saved.createdAt }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}
