"use client";
import Link from "next/link";
import { useState } from "react";
import AuthShell from "@/components/AuthShell";
import { createClient } from "@/lib/supabase/client";

export default function Page() {
  const [email, setEmail] = useState(""); const [done, setDone] = useState(false); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const { error } = await createClient().auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/auth/callback?next=/reset-password` });
    setBusy(false); if (error) setErr(error.message); else setDone(true);
  }
  return (
    <AuthShell title="Reset your password" sub="Enter your email and we will send a recovery link.">
      {done ? <p style={{ color: "var(--dark-green)", fontWeight: 600 }}>If an account exists for {email}, a recovery link is on its way.</p> : (
        <form onSubmit={submit} style={{ display: "grid", gap: 14 }}>
          <input className="field" type="email" placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          {err && <p role="alert" style={{ color: "#c0392b", margin: 0, fontSize: 14 }}>{err}</p>}
          <button className="btn btn-primary" disabled={busy}>{busy ? "Sending..." : "Send recovery link"}</button>
        </form>)}
      <p style={{ marginTop: 24 }}><Link href="/signin" style={{ color: "var(--green)", fontWeight: 700 }}>Back to sign in</Link></p>
    </AuthShell>
  );
}
