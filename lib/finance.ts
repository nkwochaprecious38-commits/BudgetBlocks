export type EntryType = "revenue" | "expense";
export interface Line { type: EntryType; category: string; month: string; amount: number }   // month: YYYY-MM-01
export interface Tx { type: EntryType; category: string; date: string; amount: number }       // date: YYYY-MM-DD
export const monthKey = (d: string) => d.slice(0, 7);
export const monthsOf = (year: number) => Array.from({ length: 12 }, (_, i) => `${year}-${String(i + 1).padStart(2, "0")}`);
export const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
const r2 = (n: number) => Math.round(n * 100) / 100;

export interface CatRow { type: EntryType; category: string; budget: number; actual: number; variance: number; pct: number | null; favorable: boolean }
// variance = actual - budget. Favorable when revenue is at/above plan or expense is at/below plan.
export function byCategory(lines: Line[], txs: Tx[]): CatRow[] {
  const map = new Map<string, CatRow>();
  const get = (type: EntryType, category: string) => {
    const k = `${type}|${category}`;
    if (!map.has(k)) map.set(k, { type, category, budget: 0, actual: 0, variance: 0, pct: null, favorable: true });
    return map.get(k)!;
  };
  lines.forEach((l) => (get(l.type, l.category).budget += l.amount));
  txs.forEach((t) => (get(t.type, t.category).actual += t.amount));
  return [...map.values()].map((r) => {
    const variance = r2(r.actual - r.budget);
    return { ...r, budget: r2(r.budget), actual: r2(r.actual), variance, pct: r.budget ? r2((variance / r.budget) * 100) : null, favorable: r.type === "revenue" ? variance >= 0 : variance <= 0 };
  }).sort((a, b) => Math.abs(b.variance) - Math.abs(a.variance));
}
export interface Totals { revenue: number; expense: number; net: number }
export const totals = (rows: { type: EntryType; amount: number }[]): Totals => {
  const revenue = r2(rows.filter((r) => r.type === "revenue").reduce((s, r) => s + r.amount, 0));
  const expense = r2(rows.filter((r) => r.type === "expense").reduce((s, r) => s + r.amount, 0));
  return { revenue, expense, net: r2(revenue - expense) };
};
export function monthlySeries(year: number, lines: Line[], txs: Tx[]) {
  return monthsOf(year).map((m, i) => {
    const b = totals(lines.filter((l) => monthKey(l.month) === m).map((l) => ({ type: l.type, amount: l.amount })));
    const a = totals(txs.filter((t) => monthKey(t.date) === m).map((t) => ({ type: t.type, amount: t.amount })));
    return { month: MONTH_LABELS[i], key: m, budgetRevenue: b.revenue, budgetExpense: b.expense, actualRevenue: a.revenue, actualExpense: a.expense, budgetNet: b.net, actualNet: a.net };
  });
}
/**
 * Deterministic forecast. Months up to the last month with any actual use actuals.
 * Later months start from the average of the last three actual months (falls back to budget when
 * there are no actuals), then revenue compounds by `revenueGrowth`% per month and expenses are
 * shifted by `expenseChange`%.
 */
export function forecast(year: number, lines: Line[], txs: Tx[], revenueGrowth: number, expenseChange: number) {
  const series = monthlySeries(year, lines, txs);
  let last = -1; series.forEach((s, i) => { if (s.actualRevenue || s.actualExpense) last = i; });
  const recent = series.slice(Math.max(0, last - 2), last + 1);
  const avg = (f: (s: (typeof series)[0]) => number) => (recent.length ? recent.reduce((s, x) => s + f(x), 0) / recent.length : 0);
  return series.map((s, i) => {
    if (i <= last) return { month: s.month, revenue: s.actualRevenue, expense: s.actualExpense, net: r2(s.actualRevenue - s.actualExpense), actual: true };
    const k = i - last;
    const baseRev = last >= 0 ? avg((x) => x.actualRevenue) : s.budgetRevenue;
    const baseExp = last >= 0 ? avg((x) => x.actualExpense) : s.budgetExpense;
    const revenue = r2(baseRev * Math.pow(1 + revenueGrowth / 100, k));
    const expense = r2(baseExp * (1 + expenseChange / 100));
    return { month: s.month, revenue, expense, net: r2(revenue - expense), actual: false };
  });
}
