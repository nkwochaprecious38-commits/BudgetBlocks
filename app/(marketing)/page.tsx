import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Layers, ShieldCheck, Sparkles, Users } from "lucide-react";
import EmailBar from "@/components/EmailBar";
import Blocks from "@/components/Blocks";
import { AGENTS, INDUSTRIES, SOLUTION_GROUPS, SOURCES, SURFACES } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* 1. HERO */}
      <section className="home-hero">
        <div className="glow" /><div className="grid-bg" /><Blocks />
        <div className="center">
          <div className="hh-head">
            <p className="eyebrow">AI-native budgeting &amp; FP&amp;A</p>
            <h1 className="h-xl" style={{ margin: "0 0 24px" }}>The agentic <span className="accent">budget</span> platform</h1>
            <p className="hh-desc">One platform for budgeting, forecasting and variance reporting, powered by AI agents on clean, governed data. Keep the tools you love. Defend every number.</p>
            <div style={{ marginTop: 36 }}><EmailBar /></div>
            <p style={{ marginTop: 14, fontSize: 13, color: "rgba(255,255,255,.55)" }}>Free to start. No credit card required.</p>
          </div>
        </div>
      </section>

      {/* 2. INDUSTRIES STRIP */}
      <section style={{ padding: "56px 0 8px", background: "var(--white)" }}>
        <div className="center" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 22, fontWeight: 500, color: "var(--muted)", margin: "0 0 24px" }}>Built for finance teams in every industry.</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {INDUSTRIES.map(([s, n]) => (<Link key={s} href={`/industries/${s}`} className="chip" style={{ padding: "9px 16px", fontSize: 14 }}>{n}</Link>))}
          </div>
        </div>
      </section>

      {/* 3. WHY */}
      <section className="streaks">
        <div className="center">
          <div className="hs-header">
            <div>
              <p className="eyebrow">Why BudgetBlocks</p>
              <h2 className="h-lg" style={{ margin: "0 0 20px" }}>From data chaos to <span className="accent">clarity</span></h2>
              <p style={{ fontFamily: "var(--secondary-font)", color: "rgba(255,255,255,.78)", fontSize: 17, lineHeight: 1.6 }}>BudgetBlocks unifies your budgets and actuals into a single clean layer, automates the workflows on top of it, and turns the output into insight: the story behind the numbers and the plan for whatever comes next.</p>
            </div>
          </div>
          <div className="hs-grid">
            {[
              [Clock, "Answers before the meeting starts.", "The variance is explained and the forecast is current before anyone asks."],
              [Users, "Your team, out of the busywork.", "BlockAgents handle the data pulls, the reconciliation and the report drafting. Your analysts get their week back."],
              [ShieldCheck, "AI you can put in front of the auditors.", "Every insight traces back to the entries and assumptions behind it. When someone asks where a number came from, you have the backup."],
            ].map(([I, t, d]: any) => (
              <div className="card3" key={t}><div className="ico"><I size={20} /></div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AGENTIC FINANCE LAYER */}
      <section className="afl">
        <div className="center">
          <p className="eyebrow dark">The Agentic Finance Layer</p>
          <h2 className="h-md" style={{ maxWidth: 760, color: "var(--dark-blue)", margin: "0 0 20px" }}>The layer that connects your data to <span className="accent-d">your decisions.</span></h2>
          <p style={{ maxWidth: 680, color: "var(--muted)", fontSize: 18, lineHeight: 1.6, fontFamily: "var(--secondary-font)" }}>BudgetBlocks unifies fragmented data into one governed layer, then puts it to work in the tools your team uses. Data goes in messy. It comes out decision-ready.</p>
          <Link href="/platform-overview" className="btn btn-primary" style={{ marginTop: 28 }}>Explore the platform <ArrowRight size={16} /></Link>
          <div className="flow">
            <div className="node"><b style={{ color: "var(--dark-blue)" }}>Source connections</b><div className="chips">{["CSV import", "Ledgers", "Payroll", "CRM", "Billing"].map((c) => <span className="chip" key={c}>{c}</span>)}</div></div>
            <ArrowRight className="arrow" color="#229e66" />
            <div className="node core"><b>The Finance Layer</b><div className="chips">{["Budgets", "Actuals", "Drivers", "Scenarios", "Governance"].map((c) => <span className="chip" key={c}>{c}</span>)}</div></div>
            <ArrowRight className="arrow" color="#229e66" />
            <div className="node"><b style={{ color: "var(--dark-blue)" }}>Surfaces</b><div className="chips">{["Web workspace", "Spreadsheets", "Chat", "Decks", "AI assistants"].map((c) => <span className="chip" key={c}>{c}</span>)}</div></div>
          </div>
        </div>
      </section>

      {/* 5. SOLUTIONS */}
      <section className="solutions">
        <div className="center">
          <p className="eyebrow dark">Solutions</p>
          <h2 className="h-md" style={{ maxWidth: 760, color: "var(--dark-blue)", margin: 0 }}>Built for the work on your desk <span className="accent-d">this quarter</span></h2>
          <div className="sol-grid">
            {SOLUTION_GROUPS.map((g) => (
              <div className="sol" key={g.slug}>
                <h3><Link href={`/${g.slug}`}>{g.name}</Link><ArrowRight size={18} color="#229e66" /></h3>
                <p>{g.blurb}</p>
                <ul>{g.items.map(([s, n]) => <li key={s}><Link href={`/${s}`}>{n}</Link></li>)}</ul>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <h3 style={{ fontSize: 20, color: "var(--dark-blue)", margin: "0 0 12px" }}>Not sure where to start?</h3>
            <Link href="/signup" className="btn btn-primary">Get started</Link>
          </div>
        </div>
      </section>

      {/* 6. SURFACES */}
      <section className="surfaces">
        <div className="center">
          <h2 className="h-md" style={{ color: "var(--dark-blue)", maxWidth: 760, margin: "0 0 16px" }}>Connect to BudgetBlocks from everywhere you work</h2>
          <p style={{ maxWidth: 640, color: "var(--muted)", fontSize: 18, lineHeight: 1.6, margin: 0 }}>Reach your single source of truth from where you work every day, without learning another tool.</p>
          <div className="surf-grid">
            {SURFACES.map((s) => (
              <Link key={s.slug} href={`/surfaces/${s.slug}`} className="surf">
                <span className={s.live ? "tag-live" : "tag-soon"}>{s.live ? "Live" : "Roadmap"}</span>
                <div className="ico" style={{ background: "#fff", border: "1px solid var(--line)" }}><Layers size={20} /></div>
                <h3>{s.name}</h3><p>{s.blurb}</p><span className="go">{s.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. STATEMENT BAND */}
      <section className="stmt">
        <div className="center" style={{ position: "relative", maxWidth: 900 }}>
          <h2 className="h-lg" style={{ margin: "0 0 16px" }}>Your AI is only as good as the data underneath it.</h2>
          <p className="accent h-md" style={{ margin: "0 0 28px", fontSize: "clamp(24px,3vw,36px)" }}>We make that data trustworthy and traceable.</p>
          <p style={{ fontFamily: "var(--secondary-font)", color: "rgba(255,255,255,.78)", fontSize: 18, lineHeight: 1.65 }}>For AI to work, it needs your business context with security intact. BudgetBlocks points every AI answer to one governed layer, traceable to the entries behind it and visible only to the right user. So when AI gives you an answer, you can trust it.</p>
        </div>
      </section>

      {/* 8. AGENTS */}
      <section className="afpa">
        <div className="center">
          <p className="eyebrow dark">AI at BudgetBlocks</p>
          <h2 className="h-md" style={{ color: "var(--dark-blue)", maxWidth: 820, margin: 0 }}>Four agent teams. One super agent. <span className="accent-d">The full FP&amp;A workflow.</span></h2>
          <div className="super">
            <div style={{ maxWidth: 640 }}>
              <p className="eyebrow" style={{ marginBottom: 10 }}>Super Agent</p>
              <p style={{ fontSize: 22, margin: 0, lineHeight: 1.4 }}>Plans the work, orchestrates every team and returns the decision-ready answer.</p>
            </div>
            <Sparkles size={44} color="#70cf98" />
          </div>
          <div className="afpa-grid">
            {AGENTS.map((a) => (
              <div className="agent" key={a.slug}>
                <div className="ico"><Sparkles size={20} /></div>
                <h3>{a.name}</h3><p>{a.blurb}</p><Link href={`/ai-agents/${a.slug}`}>{a.cta} →</Link>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
            <Link href="/signup" className="btn btn-primary">Get started <ArrowRight size={16} /></Link>
            <Link href="/ai-agents" className="btn btn-outline-d">Meet the BlockAgents</Link>
          </div>
        </div>
      </section>

      {/* 9. PLANNER AGENT */}
      <section className="planner">
        <div className="center box">
          <div>
            <p className="eyebrow dark">Planner Agent</p>
            <h2 className="h-md" style={{ color: "var(--dark-blue)", margin: "0 0 20px" }}>Meet the Planner Agent</h2>
            <p style={{ color: "var(--muted)", fontSize: 18, lineHeight: 1.65, margin: "0 0 20px" }}>Describe a growth plan in plain language. The Planner builds scenarios from your live actuals, flags the risky assumptions and stages the plan for your review. Every number traces to the source.</p>
            <Link href="/ai-agents/planners" className="btn btn-primary">Explore the Planner Agent <ArrowRight size={16} /></Link>
          </div>
          <div className="prompt-card">
            <p className="eyebrow" style={{ marginBottom: 14 }}>How it works</p>
            {["You set the drivers: growth and expense change.", "The platform computes every month deterministically.", "The agent explains the result in plain language.", "You review, adjust and save the scenario."].map((t, i) => (
              <div key={t} style={{ display: "flex", gap: 14, padding: "12px 0", borderTop: i ? "1px solid rgba(255,255,255,.1)" : 0 }}>
                <CheckCircle2 size={20} color="#70cf98" style={{ flex: "0 0 auto", marginTop: 2 }} /><span style={{ color: "rgba(255,255,255,.85)", lineHeight: 1.5 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. WHY TEAMS PICK */}
      <section className="why">
        <div className="center">
          <p className="eyebrow dark">Built on finance thinking, for finance teams</p>
          <h2 className="h-md" style={{ color: "var(--dark-blue)", margin: 0 }}>Why teams pick <span className="accent-d">BudgetBlocks</span></h2>
          <div className="why-grid">
            {[["1", "One governed layer", "Budgets, actuals and forecasts live in one model, so every report agrees."], ["Zero", "New tools to learn", "Import your existing CSVs and export anywhere. BudgetBlocks meets your workflow where it is."], ["AI", "Ready, and accountable", "Clean, governed data makes every AI answer better. All arithmetic stays deterministic."]].map(([b, t, d]) => (
              <div className="stat" key={t}><div className="big">{b}</div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
          <div className="stat" style={{ marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <div><h3 style={{ margin: "0 0 6px", fontSize: 22 }}>See it on your own numbers.</h3><p>Most teams start with one workflow and expand. Bring your messiest budget.</p></div>
            <Link href="/signup" className="btn btn-primary">Get started</Link>
          </div>
        </div>
      </section>

      {/* 11. INTEGRATIONS */}
      <section className="integ">
        <div className="center" style={{ textAlign: "center", marginBottom: 40 }}>
          <p className="eyebrow dark">Source Connections</p>
          <h2 className="h-md" style={{ color: "var(--dark-blue)", margin: "0 0 12px" }}>Connects to the systems your business already runs on.</h2>
          <p style={{ color: "var(--muted)", margin: 0 }}>CSV import is live today. Native connectors are on the roadmap.</p>
        </div>
        <div style={{ overflow: "hidden" }}><div className="marq">{[...SOURCES, ...SOURCES].map((s, i) => <span key={i}>{s}</span>)}</div></div>
        <div style={{ textAlign: "center", marginTop: 36 }}><Link href="/integrations" className="btn btn-outline-d">See all source connections</Link></div>
      </section>

      {/* 12. CTA */}
      <section className="bookdemo">
        <div className="center" style={{ position: "relative" }}>
          <h2 className="h-lg" style={{ margin: "0 auto 24px", maxWidth: 800 }}>See your numbers, decision-ready.</h2>
          <p style={{ fontFamily: "var(--secondary-font)", color: "rgba(255,255,255,.78)", fontSize: 17, maxWidth: 640, margin: "0 auto 30px" }}>Start with a first budget and your latest actuals, from books to boardroom.</p>
          <div style={{ display: "flex", justifyContent: "center" }}><EmailBar glass /></div>
        </div>
      </section>
    </>
  );
}
