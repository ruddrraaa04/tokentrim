import { NextResponse } from 'next/server';
import { saveLead } from '../../../lib/reportStore';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || '').trim();
    if (!email || !email.includes('@')) return NextResponse.json({ error: 'Valid email required' }, { status: 400 });
    const lead = saveLead(email, Number(body.annualizedSavings || 0), Number(body.workloadCount || 0));
    return NextResponse.json({ ok: true, id: lead.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}
