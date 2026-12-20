"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { createClient } from "@/lib/supabase/client";

export default function Page() {
  const router = useRouter(); const [pw, setPw] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const { error } = await createClient().auth.updateUser({ password: pw });
    if (error) { setErr(error.message); setBusy(false); } else { router.replace("/app"); router.refresh(); }
  }
  return (
    <AuthShell title="Choose a new password" sub="Use at least 8 characters.">
      <form onSubmit={submit} style={{ display: "grid", gap: 14 }}>
        <input className="field" type="password" minLength={8} placeholder="New password" value={pw} onChange={(e) => setPw(e.target.value)} required autoComplete="new-password" />
        {err && <p role="alert" style={{ color: "#c0392b", margin: 0, fontSize: 14 }}>{err}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? "Saving..." : "Update password"}</button>
      </form>
    </AuthShell>
  );
}
