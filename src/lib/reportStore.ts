import fs from 'fs';
import os from 'os';
import path from 'path';
import { OptimizationReport, WorkloadItem } from './costEngine';

export interface SavedReport { id: string; createdAt: string; title: string; workloads: WorkloadItem[]; report: OptimizationReport; }
export interface LeadEntry { id: string; createdAt: string; email: string; annualizedSavings: number; workloadCount: number; }

const DATA_DIR = process.env.VERCEL ? path.join(os.tmpdir(), 'tokentrim-data') : path.join(process.cwd(), '.tokentrim-data');
const REPORTS_FILE = path.join(DATA_DIR, 'reports.json');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(REPORTS_FILE)) fs.writeFileSync(REPORTS_FILE, '[]');
  if (!fs.existsSync(LEADS_FILE)) fs.writeFileSync(LEADS_FILE, '[]');
}

export function saveReport(title: string, workloads: WorkloadItem[], report: OptimizationReport): SavedReport {
  ensureStore();
  const list: SavedReport[] = JSON.parse(fs.readFileSync(REPORTS_FILE, 'utf8'));
  const id = 'tt-' + Math.random().toString(36).slice(2, 8);
  const entry: SavedReport = { id, createdAt: new Date().toISOString(), title, workloads, report };
  list.unshift(entry);
  fs.writeFileSync(REPORTS_FILE, JSON.stringify(list.slice(0, 100), null, 2));
  return entry;
}

export function getReportById(id: string): SavedReport | null {
  ensureStore();
  const list: SavedReport[] = JSON.parse(fs.readFileSync(REPORTS_FILE, 'utf8'));
  return list.find((r) => r.id === id) ?? null;
}

export function saveLead(email: string, annualizedSavings: number, workloadCount: number): LeadEntry {
  ensureStore();
  const list: LeadEntry[] = JSON.parse(fs.readFileSync(LEADS_FILE, 'utf8'));
  const entry: LeadEntry = { id: 'lead-' + Date.now(), createdAt: new Date().toISOString(), email, annualizedSavings, workloadCount };
  list.unshift(entry);
  fs.writeFileSync(LEADS_FILE, JSON.stringify(list.slice(0, 200), null, 2));
  return entry;
}
