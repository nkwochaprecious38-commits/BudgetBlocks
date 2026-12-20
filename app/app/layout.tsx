import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { createServer } from "@/lib/supabase/server";
import AppProvider from "@/components/app/AppProvider";
import Sidebar from "@/components/app/Sidebar";

export const metadata: Metadata = { title: "Workspace" };
export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = await createServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/signin");
  return (
    <AppProvider userId={user.id} email={user.email ?? ""}>
      <div className="app-shell" style={{ display: "flex", minHeight: "100vh", background: "#f6f8fc", marginTop: -72 }}>
        <Sidebar />
        <main style={{ flex: 1, minWidth: 0, padding: "32px clamp(16px,3vw,40px) 80px" }}>{children}</main>
      </div>
    </AppProvider>
  );
}
