import Link from "next/link";
import Logo from "./Logo";
import { FOOTER } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="center">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 40, justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ marginBottom: 20 }}><Logo white size={1.25} /></div>
            <p className="tag">The agentic platform that helps you shape what happens next.</p>
            <p style={{ marginTop: 18, fontSize: 13, color: "rgba(255,255,255,.6)" }}>Row level security on every table · Server-side AI keys</p>
          </div>
          <div className="news" style={{ maxWidth: 460, width: "100%" }}>
            <h4>Get product updates</h4>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,.75)", margin: "0 0 14px" }}>Create a free account to hear about new modules and surfaces as they launch.</p>
            <Link href="/signup" className="btn btn-green">Get started free</Link>
          </div>
        </div>
        <div className="cols" style={{ gridTemplateColumns: "repeat(5,1fr)" }}>
          {FOOTER.map((c) => (
            <div key={c.h}>
              <h5>{c.h}</h5>
              {c.links.map((l) => <Link key={l[1]} href={l[0]}>{l[1]}</Link>)}
            </div>
          ))}
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} BudgetBlocks. All rights reserved.</span>
          <span><Link href="/privacy-policy">Privacy</Link> · <Link href="/terms-of-service">Terms</Link> · <Link href="/contact">Contact</Link></span>
        </div>
      </div>
      <style>{`@media(max-width:900px){.footer .cols{grid-template-columns:repeat(2,1fr)!important}}`}</style>
    </footer>
  );
}
