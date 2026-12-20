import { z } from "zod";
import type { EntryType } from "./finance";

export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = []; let cur: string[] = []; let f = ""; let q = false;
  const s = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === '"' && s[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { cur.push(f); f = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && s[i + 1] === "\n") i++; cur.push(f); f = ""; if (cur.some((x) => x.trim())) rows.push(cur); cur = []; }
    else f += c;
  }
  cur.push(f); if (cur.some((x) => x.trim())) rows.push(cur);
  if (!rows.length) return [];
  const head = rows[0].map((h) => h.trim().toLowerCase());
  return rows.slice(1).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? "").trim()])));
}
const type = z.preprocess((v) => String(v).toLowerCase(), z.enum(["revenue", "expense"]));
const amount = z.preprocess((v) => Number(String(v).replace(/[$,\s]/g, "")), z.number().finite().min(0).max(1e12));
export const TxRow = z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date must be YYYY-MM-DD"), type, category: z.string().min(1).max(80), description: z.string().max(300).optional(), amount });
export const LineRow = z.object({ month: z.string().regex(/^\d{4}-\d{2}$/, "month must be YYYY-MM"), type, category: z.string().min(1).max(80), amount });

export function validate<S extends z.ZodTypeAny>(schema: S, rows: Record<string, string>[]) {
  const ok: z.output<S>[] = []; const errors: string[] = [];
  rows.forEach((r, i) => { const p = schema.safeParse(r); if (p.success) ok.push(p.data); else errors.push(`Row ${i + 2}: ${p.error.issues.map((x) => `${x.path.join(".")} ${x.message}`).join("; ")}`); });
  return { ok, errors };
}
export type { EntryType };
