"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Plan } from "@/lib/plans";

export function checkoutUrl(plan: Plan, user: { id: string; email?: string | null }) {
  const u = new URL(plan.link!);
  u.searchParams.set("client_reference_id", user.id);
  if (user.email) u.searchParams.set("prefilled_email", user.email);
  return u.toString();
}

export default function PlanButton({ plan, current, className = "btn btn-primary" }: { plan: Plan; current?: boolean; className?: string }) {
  const [user, setUser] = useState<{ id: string; email?: string | null } | null | undefined>(undefined);
  useEffect(() => { createClient().auth.getUser().then(({ data }) => setUser(data.user ? { id: data.user.id, email: data.user.email } : null)); }, []);
  if (current) return <span className="btn btn-outline-d" style={{ cursor: "default" }}>Current plan</span>;
  if (!plan.link) return <Link href={user ? "/app" : "/signup"} className={className.replace("btn-primary", "btn-outline-d")} style={{ width: "100%" }}>{user ? "Open workspace" : "Start free"}</Link>;
  if (user) return <a href={checkoutUrl(plan, user)} className={className} style={{ width: "100%" }}>Upgrade to {plan.name}</a>;
  return <Link href={`/signup?plan=${plan.id}`} className={className} style={{ width: "100%" }}>Get started with {plan.name}</Link>;
}
