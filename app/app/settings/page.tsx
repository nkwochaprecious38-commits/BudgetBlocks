"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useApp } from "@/components/app/AppProvider";
import { Err, Head } from "@/components/app/ui";

export default function Settings() {
  const { userId, email } = useApp();
  const [p, setP] = useState({ full_name: "", company: "" }); const [pw, setPw] = useState("");
  const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  const sb = createClient();
  useEffect(() => { sb.from("bbx_profiles").select("full_name,company").eq("id", userId).maybeSingle().then(({ data }) => data && setP({ full_name: data.full_name ?? "", company: data.company ?? "" })); /* eslint-disable-next-line */ }, [userId]);
  async function saveProfile(e: React.FormEvent) { e.preventDefault(); setErr(""); setMsg("");
    const { error } = await sb.from("bbx_profiles").upsert({ id: userId, ...p }); if (error) setErr(error.message); else setMsg("Profile saved."); }
  async function savePw(e: React.FormEvent) { e.preventDefault(); setErr(""); setMsg("");
    const { error } = await sb.auth.updateUser({ password: pw }); if (error) setErr(error.message); else { setMsg("Password updated."); setPw(""); } }
  return (<>
    <Head title="Settings" sub="Your profile and account security." />
    <Err msg={err} />{msg && <p role="status" style={{ color: "#0a7a4b" }}>{msg}</p>}
    <div style={{ display: "grid", gap: 20, maxWidth: 520 }}>
      <form onSubmit={saveProfile} className="app-card" style={{ padding: 24, display: "grid", gap: 12 }}>
        <h2 style={{ margin: 0, fontSize: 18 }}>Profile</h2>
        <input className="field" value={email} disabled aria-label="Email" />
        <input className="field" placeholder="Full name" value={p.full_name} onChange={(e) => setP({ ...p, full_name: e.target.value })} />
        <input className="field" placeholder="Company" value={p.company} onChange={(e) => setP({ ...p, company: e.target.value })} />
        <button className="btn btn-primary">Save profile</button></form>
      <form onSubmit={savePw} className="app-card" style={{ padding: 24, display: "grid", gap: 12 }}>
        <h2 style={{ margin: 0, fontSize: 18 }}>Change password</h2>
        <input className="field" type="password" minLength={8} placeholder="New password" value={pw} onChange={(e) => setPw(e.target.value)} required autoComplete="new-password" />
        <button className="btn btn-primary">Update password</button></form>
    </div>
  </>);
}
