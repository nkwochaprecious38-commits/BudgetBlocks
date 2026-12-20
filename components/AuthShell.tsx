import Logo from "./Logo";
export default function AuthShell({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="auth-wrap">
      <div className="auth-side">
        <p className="eyebrow">BudgetBlocks</p>
        <h2 className="h-md" style={{ margin: "0 0 18px" }}>Defend every number.</h2>
        <p style={{ color: "rgba(255,255,255,.72)", fontSize: 18, lineHeight: 1.6, maxWidth: 420 }}>Budgets, actuals, scenarios and AI commentary on one governed layer, with a trail back to every entry.</p>
      </div>
      <div className="auth-main">
        <div style={{ width: "100%", maxWidth: 400 }}>
          <div style={{ marginBottom: 28 }}><Logo size={1.1} /></div>
          <h1 style={{ fontSize: 30, fontWeight: 600, color: "var(--dark-blue)", margin: "0 0 8px", letterSpacing: -0.5 }}>{title}</h1>
          <p style={{ color: "var(--muted)", margin: "0 0 26px" }}>{sub}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
