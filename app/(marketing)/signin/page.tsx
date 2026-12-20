"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { createClient } from "@/lib/supabase/client";

function Form() {
  const router = useRouter(); const sp = useSearchParams();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [err, setErr] = useState(sp.get("error") || ""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const { error } = await createClient().auth.signInWithPassword({ email, password });
    if (error) { setErr(error.message); setBusy(false); return; }
    const next = sp.get("next"); router.replace(next && next.startsWith("/") && !next.startsWith("//") ? next : "/app"); router.refresh();
  }
  return (
    <AuthShell title="Sign in" sub="Welcome back. Pick up where you left off.">
      <form onSubmit={submit} style={{ display: "grid", gap: 14 }}>
        <input className="field" type="email" placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        <input className="field" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
        {err && <p role="alert" style={{ color: "#c0392b", margin: 0, fontSize: 14 }}>{err}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
        <Link href="/forgot-password" style={{ fontSize: 14, color: "var(--green)", fontWeight: 600 }}>Forgot your password?</Link>
      </form>
      <p style={{ marginTop: 28, color: "var(--muted)", fontSize: 14 }}>New to BudgetBlocks? <Link href="/signup" style={{ color: "var(--green)", fontWeight: 700 }}>Get started</Link></p>
    </AuthShell>
  );
}
export default function Page() { return <Suspense><Form /></Suspense>; }
