import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Check } from "lucide-react";
import type { PageDef } from "@/lib/pages";
import { SURFACES } from "@/lib/site";

const split = (s: string) => { const i = s.indexOf("|"); return [s.slice(0, i), s.slice(i + 1)]; };

export default function PageTemplate({ page }: { page: PageDef }) {
  const crumbs = page.path.split("/");
  return (
    <>
      <section className="page-hero">
        <div className="glow" />
        <div className="center" style={{ position: "relative" }}>
          <div className="crumb"><Link href="/">Home</Link> / {page.group}</div>
          <h1 className="h-lg" style={{ maxWidth: 900, margin: "0 0 22px" }}>{page.title}</h1>
          <p style={{ fontFamily: "var(--secondary-font)", color: "rgba(255,255,255,.75)", fontSize: 19, lineHeight: 1.6, maxWidth: 680, margin: "0 0 32px" }}>{page.sub}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/signup" className="btn btn-green">Get started <ArrowRight size={16} /></Link>
            <Link href="/pricing" className="btn btn-outline">View pricing</Link>
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--white)" }}>
        <div className="center">
          <h2 className="h-md" style={{ color: "var(--dark-blue)", maxWidth: 760, margin: "0 0 44px" }}>{page.painTitle}</h2>
          <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
            {page.pains.map((x, i) => { const [t, d] = split(x); return (
              <div className="pain" key={t}><span className="n">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>); })}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "linear-gradient(140deg,#0a1229,#12264d 60%,#1a3a5c)", color: "#fff" }}>
        <div className="center">
          <p className="eyebrow">The BudgetBlocks approach</p>
          <h2 className="h-md" style={{ maxWidth: 760, margin: "0 0 44px" }}>{page.solveTitle}</h2>
          <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
            {page.solves.map((x) => { const [t, d] = split(x); return (
              <div key={t} style={{ border: "1px solid rgba(255,255,255,.14)", background: "rgba(255,255,255,.04)", borderRadius: 16, padding: 28 }}>
                <Sparkles size={22} color="#70cf98" /><h3 style={{ fontSize: 20, margin: "16px 0 8px", fontWeight: 600 }}>{t}</h3>
                <p style={{ color: "rgba(255,255,255,.72)", lineHeight: 1.6, margin: 0 }}>{d}</p>
              </div>); })}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "#fff" }}>
        <div className="center">
          <p className="eyebrow dark">Use cases</p>
          <h2 className="h-md" style={{ color: "var(--dark-blue)", margin: "0 0 40px" }}>Where finance teams put it to work.</h2>
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
            {page.uses.map((u) => (<div className="use" key={u}><Check size={20} color="#229e66" style={{ flex: "0 0 auto", marginTop: 2 }} /><b style={{ color: "var(--dark-blue)" }}>{u}</b></div>))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--off-blue)" }}>
        <div className="center">
          <h2 className="h-md" style={{ color: "var(--dark-blue)", margin: "0 0 36px" }}>One governed layer, on every surface.</h2>
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
            {SURFACES.map((s) => (
              <Link key={s.slug} href={`/surfaces/${s.slug}`} className="use" style={{ flexDirection: "column", gap: 6, position: "relative" }}>
                <b style={{ color: "var(--dark-blue)" }}>{s.name}</b><span style={{ color: "var(--muted)", fontSize: 14 }}>{s.live ? "Live now" : "Roadmap"}</span>
              </Link>))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "#fff" }}>
        <div className="center" style={{ display: "flex", gap: 32, alignItems: "center", flexWrap: "wrap" }}>
          <ShieldCheck size={56} color="#229e66" />
          <div style={{ flex: "1 1 420px" }}>
            <h2 className="h-md" style={{ color: "var(--dark-blue)", margin: "0 0 12px", fontSize: "clamp(26px,3vw,38px)" }}>Board-ready means audit-ready.</h2>
            <p style={{ color: "var(--muted)", fontSize: 17, lineHeight: 1.65, margin: 0 }}>Every total opens to the entries behind it. Calculations are deterministic. AI only narrates figures the platform has already computed, and every call is logged to your account.</p>
          </div>
        </div>
      </section>

      <section className="bookdemo" style={{ padding: "100px 0" }}>
        <div className="center" style={{ position: "relative" }}>
          <h2 className="h-lg" style={{ margin: "0 auto 22px", maxWidth: 760 }}>See it on your own numbers.</h2>
          <Link href="/signup" className="btn btn-green">Get started free <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="sec faq" style={{ background: "#fff" }}>
        <div className="center" style={{ maxWidth: 900 }}>
          <h2 className="h-md" style={{ color: "var(--dark-blue)", margin: "0 0 28px" }}>Questions, answered.</h2>
          {page.faqs.map((x) => { const [q, a] = split(x); return (
            <details key={q}><summary>{q}<span className="pl">+</span></summary><p>{a}</p></details>); })}
        </div>
      </section>
    </>
  );
}
