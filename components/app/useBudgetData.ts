"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Line, Tx } from "@/lib/finance";

export interface TxRec extends Tx { id: string; description: string | null }
export interface LineRec extends Line { id: string }
export function useBudgetData(budgetId: string | null) {
  const sb = useMemo(() => createClient(), []);
  const [lines, setLines] = useState<LineRec[]>([]); const [txs, setTxs] = useState<TxRec[]>([]);
  const [loading, setLoading] = useState(false); const [error, setError] = useState("");
  const reload = useCallback(async () => {
    if (!budgetId) { setLines([]); setTxs([]); return; }
    setLoading(true); setError("");
    const [l, t] = await Promise.all([
      sb.from("bbx_budget_lines").select("id,type,category,month,amount").eq("budget_id", budgetId).limit(5000),
      sb.from("bbx_transactions").select("id,type,category,date,description,amount").eq("budget_id", budgetId).order("date", { ascending: false }).limit(5000),
    ]);
    if (l.error || t.error) setError((l.error || t.error)!.message);
    setLines(((l.data ?? []) as any[]).map((x) => ({ ...x, amount: Number(x.amount), month: String(x.month) })));
    setTxs(((t.data ?? []) as any[]).map((x) => ({ ...x, amount: Number(x.amount), date: String(x.date) })));
    setLoading(false);
  }, [sb, budgetId]);
  useEffect(() => { reload(); }, [reload]);
  return { lines, txs, loading, error, reload, sb };
}
