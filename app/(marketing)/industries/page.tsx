import Link from "next/link";
import type { Metadata } from "next";
import { INDUSTRIES } from "@/lib/site";
export const metadata: Metadata = { title: "Industries" };
export default function Industries() {
  return (<>
    <section className="page-hero"><div className="glow" /><div className="center" style={{ position: "relative" }}>
      <h1 className="h-lg" style={{ margin: "0 0 18px" }}>Purpose-built for how each sector runs finance.</h1>
      <p style={{ color: "rgba(255,255,255,.75)", fontSize: 19, maxWidth: 640, margin: 0 }}>Pick your industry to see the challenges BudgetBlocks is designed around.</p></div></section>
    <section className="sec"><div className="center" style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
      {INDUSTRIES.map(([s, n]) => <Link key={s} href={`/industries/${s}`} className="sol"><h3>{n}</h3><p style={{ margin: 0 }}>FP&A for {n.toLowerCase()} teams →</p></Link>)}
    </div></section></>);
}
