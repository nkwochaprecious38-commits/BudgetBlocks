import { Check } from "lucide-react";
import type { Metadata } from "next";
import PlanButton from "@/components/PlanButton";
import { PLANS } from "@/lib/plans";

export const metadata: Metadata = { title: "Pricing" };
const FAQ = [
  ["How is BudgetBlocks priced?", "Simple monthly plans. Each plan sets how many budgets you can keep and how many AI insights you can generate per month. Every plan includes unlimited users on your account's data, actuals and CSV imports."],
  ["Is there a free option?", "Yes. The Explorer plan gives you one budget and a few AI insights so you can try the workspace before paying."],
  ["Do all plans include the AI agents?", "Every plan includes AI insights, with monthly allowances that grow with the plan. Calculations never depend on AI."],
  ["Do we have to change how our team works?", "No. Import your existing spreadsheets as CSV and export results any time."],
  ["Can we upgrade later?", "Yes. Upgrade from the Billing page whenever you need more budgets or AI capacity."],
  ["How is our data protected?", "Row level security in the database isolates each account's records, and AI and payment keys are only used on the server."],
  ["How does payment confirmation work?", "Your plan is activated after Stripe confirms the payment to our server, not simply when you return to the site."],
];
export default function Pricing() {
  return (<>
    <section className="page-hero" style={{ textAlign: "center" }}><div className="glow" />
      <div className="center" style={{ position: "relative" }}>
        <p className="eyebrow">Pricing</p>
        <h1 className="h-lg" style={{ margin: "0 auto 18px", maxWidth: 820 }}>A plan built around how your team works.</h1>
        <p style={{ color: "rgba(255,255,255,.75)", fontSize: 19, maxWidth: 620, margin: "0 auto" }}>Pick a tier and start budgeting today. Upgrade as your planning grows.</p>
      </div></section>
    <section className="sec" style={{ background: "var(--off-blue)", paddingTop: 72 }}>
      <div className="center">
        <h2 className="h-md" style={{ textAlign: "center", color: "var(--dark-blue)", margin: "0 0 44px" }}>See exactly what each plan unlocks.</h2>
        <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))" }}>
          {PLANS.map((p) => (
            <div key={p.id} className={`price-card ${p.id === "growth" ? "pop" : ""}`}>
              {p.id === "growth" && <span className="tag-live" style={{ top: 16, right: 16 }}>Most popular</span>}
              <h3 style={{ fontSize: 22, fontWeight: 700, color: "var(--dark-blue)", margin: 0 }}>{p.name}</h3>
              <p style={{ color: "var(--muted)", fontSize: 14.5, minHeight: 66, lineHeight: 1.5 }}>{p.blurb}</p>
              <div style={{ fontSize: 48, fontWeight: 500, letterSpacing: -1.5, color: "var(--dark-blue)" }}>${p.price}<span style={{ fontSize: 16, color: "var(--muted)", letterSpacing: 0 }}> / month</span></div>
              <ul>{p.features.map((f) => <li key={f}><Check size={18} />{f}</li>)}</ul>
              <div style={{ marginTop: "auto" }}><PlanButton plan={p} /></div>
            </div>))}
        </div>
      </div>
    </section>
    <section className="sec faq"><div className="center" style={{ maxWidth: 900 }}>
      <h2 className="h-md" style={{ color: "var(--dark-blue)", margin: "0 0 28px" }}>Pricing questions, answered.</h2>
      {FAQ.map(([q, a]) => <details key={q}><summary>{q}<span className="pl">+</span></summary><p>{a}</p></details>)}
    </div></section>
  </>);
}
