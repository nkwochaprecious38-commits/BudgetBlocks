import Link from "next/link";
export default function NotFound() {
  return (<div style={{ minHeight: "70vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
    <div><p className="eyebrow dark">404</p><h1 className="h-md" style={{ color: "var(--dark-blue)", margin: "0 0 16px" }}>This page could not be found.</h1><Link href="/" className="btn btn-primary">Back to home</Link></div></div>);
}
