import Link from "next/link";
export default function Logo({ white = false, size = 1 }: { white?: boolean; size?: number }) {
  return (
    <Link href="/" className="logo" aria-label="BudgetBlocks home" style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="m" src="/logo-mark.png" alt="" style={{ height: 34 * size, width: "auto", borderRadius: white ? 6 : 0, background: "#fff" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="w" src={white ? "/logo-wordmark-white.png" : "/logo-wordmark.png"} alt="BudgetBlocks" style={{ height: 17 * size, width: "auto" }} />
    </Link>
  );
}
