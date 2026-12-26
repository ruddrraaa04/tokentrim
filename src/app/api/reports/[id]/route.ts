import { NextResponse } from 'next/server';
import { getReportById } from '../../../../lib/reportStore';

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const found = getReportById(id);
  if (!found) return NextResponse.json({ error: 'Report not found' }, { status: 404 });
  return NextResponse.json(found);
}
