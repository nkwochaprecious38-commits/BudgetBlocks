"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { NAV } from "@/lib/site";
import { createClient } from "@/lib/supabase/client";

export default function Nav() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const sb = createClient();
    sb.auth.getUser().then(({ data }) => setSignedIn(!!data.user));
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSignedIn(!!s?.user));
    const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("click", close);
    return () => { sub.subscription.unsubscribe(); document.removeEventListener("click", close); };
  }, []);

  return (
    <header className="nav" ref={ref}>
      <div className="top">
        <Logo />
        <nav className="primary" aria-label="Primary">
          {NAV.map((g) => (
            <div key={g.label} className={`item ${open === g.label ? "open" : ""}`} onMouseEnter={() => setOpen(g.label)} onMouseLeave={() => setOpen(null)}>
              <button className="lab" aria-expanded={open === g.label} onClick={() => setOpen(open === g.label ? null : g.label)}>
                {g.label} <ChevronDown />
              </button>
              {open === g.label && (
                <div className="panel" style={{ gridTemplateColumns: `repeat(${g.cols.length}, minmax(150px, 1fr))` }}>
                  {g.cols.map((c) => (
                    <div key={c.h}>
                      <h6>{c.h}</h6>
                      {c.d && <p className="d">{c.d}</p>}
                      {c.links.map((l, i) => (
                        <Link key={l[0] + i} href={l[0]} className="l" onClick={() => setOpen(null)}>
                          {l[1]}{l[2] && <small>{l[2]}</small>}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/pricing" className="lab">Pricing</Link>
        </nav>
        <div className="cta">
          {signedIn ? (
            <Link href="/app" className="btn btn-primary">Open dashboard</Link>
          ) : (
            <>
              <Link href="/signin" className="btn btn-ghost hide-m">Sign in</Link>
              <Link href="/signup" className="btn btn-primary">Get started</Link>
            </>
          )}
          <button className="burger" aria-label="Menu" onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
        </div>
      </div>
      {mobile && (
        <div className="mobile-menu">
          {NAV.map((g) => (
            <details key={g.label}>
              <summary>{g.label} <ChevronDown size={18} /></summary>
              {g.cols.flatMap((c) => c.links).map((l, i) => (<Link key={l[0] + i} href={l[0]} onClick={() => setMobile(false)}>{l[1]}</Link>))}
            </details>
          ))}
          <Link href="/pricing" onClick={() => setMobile(false)} style={{ fontWeight: 700, padding: "16px 0" }}>Pricing</Link>
          {!signedIn && <Link href="/signin" onClick={() => setMobile(false)} style={{ fontWeight: 700 }}>Sign in</Link>}
        </div>
      )}
    </header>
  );
}
