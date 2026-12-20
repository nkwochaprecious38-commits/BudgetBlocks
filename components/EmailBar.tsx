"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function EmailBar({ glass = false, label = "Get started" }: { glass?: boolean; label?: string }) {
  const [email, setEmail] = useState("");
  const router = useRouter();
  return (
    <form className={`ecb ${glass ? "glass" : ""}`} onSubmit={(e) => { e.preventDefault(); router.push(`/signup${email ? `?email=${encodeURIComponent(email)}` : ""}`); }}>
      <label className="sr-only" htmlFor={`e-${glass}`} style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)" }}>Work email</label>
      <input id={`e-${glass}`} type="email" placeholder="Enter your work email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button type="submit">{label} <ArrowRight size={18} /></button>
    </form>
  );
}
