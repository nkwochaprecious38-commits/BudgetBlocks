"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { createClient } from "@/lib/supabase/client";

function Form() {
  const router = useRouter(); const sp = useSearchParams();
  const plan = sp.get("plan");
  const dest = plan && plan !== "free" ? "/app/billing" : "/app";
  const [f, setF] = useState({ name: "", company: "", email: sp.get("email") || "", password: "" });
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false); const [sent, setSent] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const { data, error } = await createClient().auth.signUp({
      email: f.email, password: f.password,
      options: { data: { full_name: f.name, company: f.company }, emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(dest)}` },
    });
    if (error) { setErr(error.message); setBusy(false); return; }
    if (data.session) { router.replace(dest); router.refresh(); } else { setSent(true); setBusy(false); }
  }
  if (sent) return (<AuthShell title="Check your email" sub={`We sent a confirmation link to ${f.email}. Open it to finish creating your account.`}><Link href="/signin" className="btn btn-primary">Back to sign in</Link></AuthShell>);
  return (
    <AuthShell title="Get started" sub="Create your BudgetBlocks account. Free to start.">
      <form onSubmit={submit} style={{ display: "grid", gap: 14 }}>
        <input className="field" placeholder="Full name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required />
        <input className="field" placeholder="Company" value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} />
        <input className="field" type="email" placeholder="Work email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required autoComplete="email" />
        <input className="field" type="password" placeholder="Password (8+ characters)" minLength={8} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required autoComplete="new-password" />
        {err && <p role="alert" style={{ color: "#c0392b", margin: 0, fontSize: 14 }}>{err}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? "Creating account..." : "Create account"}</button>
      </form>
      <p style={{ marginTop: 28, color: "var(--muted)", fontSize: 14 }}>Already have an account? <Link href="/signin" style={{ color: "var(--green)", fontWeight: 700 }}>Sign in</Link></p>
    </AuthShell>
  );
}
export default function Page() { return <Suspense><Form /></Suspense>; }
