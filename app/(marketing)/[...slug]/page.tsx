import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import PageTemplate from "@/components/PageTemplate";
import { PAGES, pageByPath } from "@/lib/pages";
import { GLOSSARY, POSTS, RESOURCES } from "@/lib/resources";

type Params = { slug: string[] };
const keys = (): string[] => [...PAGES.map((p) => p.path), ...Object.keys(RESOURCES), "glossary", "blog", ...Object.keys(POSTS).map((s) => `blog/${s}`)];
export function generateStaticParams() { return keys().map((k) => ({ slug: k.split("/") })); }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const path = (await params).slug.join("/");
  const pg = pageByPath(path);
  if (pg) return { title: pg.title.replace(/\.$/, ""), description: pg.sub };
  const r = RESOURCES[path];
  return { title: r?.title ?? (path === "glossary" ? "FP&A glossary" : path.startsWith("blog") ? "Blog" : "BudgetBlocks") };
}

function Simple({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (<>
    <section className="page-hero"><div className="glow" /><div className="center" style={{ position: "relative" }}>
      <h1 className="h-lg" style={{ margin: "0 0 18px" }}>{title}</h1><p style={{ color: "rgba(255,255,255,.75)", fontSize: 19, maxWidth: 680, margin: 0 }}>{sub}</p></div></section>
    <section className="sec"><div className="center prose-bb" style={{ maxWidth: 820 }}>{children}</div></section>
  </>);
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const path = (await params).slug.join("/");
  const pg = pageByPath(path);
  if (pg) return <PageTemplate page={pg} />;
  if (path === "glossary") return (<Simple title="FP&A glossary" sub="Plain-language definitions for finance planning terms.">
    {GLOSSARY.map(([t, d]) => (<div key={t} style={{ borderBottom: "1px solid var(--line)", padding: "18px 0" }}><h2 style={{ margin: "0 0 6px", fontSize: 20 }}>{t}</h2><p style={{ margin: 0 }}>{d}</p></div>))}</Simple>);
  if (path === "blog") return (<Simple title="Blog" sub="Practical writing on budgeting, planning and finance AI.">
    {Object.entries(POSTS).map(([s, p]) => (<Link key={s} href={`/blog/${s}`} className="use" style={{ display: "block", marginBottom: 16 }}><h2 style={{ margin: "0 0 6px", fontSize: 22 }}>{p.title}</h2><p style={{ margin: 0 }}>{p.sub}</p></Link>))}</Simple>);
  if (path.startsWith("blog/")) { const p = POSTS[path.slice(5)]; if (!p) notFound(); return (<Simple title={p.title} sub={p.sub}>{p.body.map((t) => <p key={t}>{t}</p>)}<p><Link href="/signup" className="btn btn-primary">Try it in the workspace</Link></p></Simple>); }
  const r = RESOURCES[path];
  if (!r) notFound();
  return (<Simple title={r.title} sub={r.sub}>
    {r.sections.map((s) => (<div key={s.h}><h2>{s.h}</h2>{s.p.map((t) => <p key={t}>{t}</p>)}</div>))}
    {r.downloads && <ul>{r.downloads.map(([n, h]) => <li key={h}><a href={h} download style={{ color: "var(--green)", fontWeight: 700 }}>{n}</a></li>)}</ul>}
    {r.cta && <p style={{ marginTop: 32 }}><Link href={r.cta[1]} className="btn btn-primary">{r.cta[0]}</Link></p>}
  </Simple>);
}
