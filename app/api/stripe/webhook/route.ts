import { NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";
import { PLAN_BY_AMOUNT } from "@/lib/plans";

export const runtime = "nodejs";

function verify(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = parts.t; const sigs = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  return sigs.some((s) => s.length === expected.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET; const svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !svc) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get("stripe-signature"), secret)) return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  const event = JSON.parse(raw);
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, svc, { auth: { persistSession: false } });

  if (event.type === "checkout.session.completed") {
    const s = event.data.object;
    const plan = PLAN_BY_AMOUNT[s.amount_total as number];
    if (s.payment_status === "paid" && s.client_reference_id && plan) {
      await admin.from("bbx_subscriptions").upsert({ user_id: s.client_reference_id, plan, status: "active", stripe_session_id: s.id, stripe_customer_id: s.customer ?? null, amount_total: s.amount_total, updated_at: new Date().toISOString() });
    }
  } else if (event.type === "customer.subscription.deleted" && event.data.object.customer) {
    await admin.from("bbx_subscriptions").update({ plan: "free", status: "active", updated_at: new Date().toISOString() }).eq("stripe_customer_id", event.data.object.customer);
  }
  return NextResponse.json({ received: true });
}
