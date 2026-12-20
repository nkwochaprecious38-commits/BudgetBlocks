"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { planById, type Plan } from "@/lib/plans";

export interface Budget { id: string; name: string; fiscal_year: number; created_at: string }
interface Ctx {
  userId: string; email: string; plan: Plan; budgets: Budget[]; loading: boolean; aiUsed: number;
  selectedId: string | null; selected: Budget | null; select: (id: string) => void; refresh: () => Promise<void>;
}
const C = createContext<Ctx | null>(null);
export const useApp = () => { const c = useContext(C); if (!c) throw new Error("no AppProvider"); return c; };

export default function AppProvider({ userId, email, children }: { userId: string; email: string; children: React.ReactNode }) {
  const sb = useMemo(() => createClient(), []);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [plan, setPlan] = useState<Plan>(planById("free"));
  const [aiUsed, setAiUsed] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSel] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const monthStart = new Date(); monthStart.setUTCDate(1); monthStart.setUTCHours(0, 0, 0, 0);
    const [b, s, u] = await Promise.all([
      sb.from("bbx_budgets").select("*").order("created_at", { ascending: false }),
      sb.from("bbx_subscriptions").select("plan,status").eq("user_id", userId).maybeSingle(),
      sb.from("bbx_ai_usage").select("id", { count: "exact", head: true }).gte("created_at", monthStart.toISOString()),
    ]);
    const list = (b.data ?? []) as Budget[]; setBudgets(list);
    setPlan(planById(s.data?.status === "active" ? s.data?.plan : "free"));
    setAiUsed(u.count ?? 0);
    setSel((cur) => (cur && list.some((x) => x.id === cur) ? cur : localStorage.getItem("bb:sel") && list.some((x) => x.id === localStorage.getItem("bb:sel")) ? localStorage.getItem("bb:sel") : list[0]?.id ?? null));
    setLoading(false);
  }, [sb, userId]);
  useEffect(() => { refresh(); }, [refresh]);
  const select = (id: string) => { localStorage.setItem("bb:sel", id); setSel(id); };
  const selected = budgets.find((x) => x.id === selectedId) ?? null;
  return <C.Provider value={{ userId, email, plan, budgets, loading, aiUsed, selectedId, selected, select, refresh }}>{children}</C.Provider>;
}
