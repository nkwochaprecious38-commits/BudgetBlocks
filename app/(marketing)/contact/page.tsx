"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const f = new FormData(e.currentTarget);
    const { error } = await createClient().from("bbx_contact_messages").insert({ name: String(f.get("name")), email: String(f.get("email")), subject: String(f.get("subject")), message: String(f.get("message")) });
    if (error) { setErr(error.message); setState("error"); } else setState("done");
  }
  return (<>
    <section className="page-hero"><div className="glow" /><div className="center" style={{ position: "relative" }}>
      <h1 className="h-lg" style={{ margin: "0 0 18px" }}>Talk to the team.</h1>
      <p style={{ color: "rgba(255,255,255,.75)", fontSize: 19, maxWidth: 620, margin: 0 }}>Questions, connector requests or feedback. We read every message.</p></div></section>
    <section className="sec"><div className="center" style={{ maxWidth: 640 }}>
      {state === "done" ? <div className="pain"><h3>Message received</h3><p>Thanks. We will reply by email.</p></div> : (
        <form onSubmit={submit} style={{ display: "grid", gap: 14 }}>
          <input className="field" name="name" placeholder="Your name" required />
          <input className="field" type="email" name="email" placeholder="Work email" required />
          <input className="field" name="subject" placeholder="Subject" required />
          <textarea className="field" name="message" rows={6} placeholder="How can we help?" required />
          {state === "error" && <p style={{ color: "#c0392b", margin: 0 }}>Could not send: {err}</p>}
          <button className="btn btn-primary" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Send message"}</button>
        </form>)}
    </div></section></>);
}
