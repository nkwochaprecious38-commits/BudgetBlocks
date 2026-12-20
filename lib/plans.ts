export type PlanId = "free" | "starter" | "growth" | "scale";
export interface Plan {
  id: PlanId; name: string; price: number; blurb: string; link: string | null;
  budgets: number; aiPerMonth: number; features: string[];
}
export const PLANS: Plan[] = [
  { id: "free", name: "Explorer", price: 0, blurb: "Try the workspace with one budget.", link: null, budgets: 1, aiPerMonth: 3,
    features: ["1 budget", "Actuals entry and CSV import", "Variance analysis", "3 AI insights per month"] },
  { id: "starter", name: "Starter", price: 47, blurb: "For founders and small finance teams building their first real plan.",
    link: "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", budgets: 3, aiPerMonth: 30,
    features: ["Up to 3 budgets", "Unlimited actuals and CSV imports", "Variance analysis with drill-down", "30 AI insights per month", "Email support"] },
  { id: "growth", name: "Growth", price: 57, blurb: "For growing teams that forecast and run scenarios every month.",
    link: "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", budgets: 10, aiPerMonth: 120,
    features: ["Up to 10 budgets", "Everything in Starter", "Driver-based scenarios and forecasts", "120 AI insights per month", "Priority support"] },
  { id: "scale", name: "Scale", price: 97, blurb: "For finance teams that plan across many budgets and need the most AI capacity.",
    link: "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", budgets: 100, aiPerMonth: 600,
    features: ["Up to 100 budgets", "Everything in Growth", "600 AI insights per month", "Priority onboarding help", "Early access to new modules"] },
];
export const planById = (id: string | null | undefined): Plan => PLANS.find((p) => p.id === id) ?? PLANS[0];
// Stripe amount (cents) -> plan, used by the verified webhook.
export const PLAN_BY_AMOUNT: Record<number, PlanId> = { 4700: "starter", 5700: "growth", 9700: "scale" };
