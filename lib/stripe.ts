import Stripe from "stripe";

export type BillingPlan = "career_report" | "founding_pro";

export const billingPlans: Record<BillingPlan, { mode: "payment" | "subscription"; priceEnv: "STRIPE_CAREER_REPORT_PRICE_ID" | "STRIPE_FOUNDING_PRO_PRICE_ID" }> = {
  career_report: { mode: "payment", priceEnv: "STRIPE_CAREER_REPORT_PRICE_ID" },
  founding_pro: { mode: "subscription", priceEnv: "STRIPE_FOUNDING_PRO_PRICE_ID" },
};

export function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) return null;
  return new Stripe(secretKey, { appInfo: { name: "CareerTutor AI", version: "1.0.0" } });
}

export function getPlanPriceId(plan: BillingPlan) {
  return process.env[billingPlans[plan].priceEnv] || null;
}

export function getAppUrl(request?: Request) {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "");
  if (configured) return configured;
  if (request) return new URL(request.url).origin;
  return "http://localhost:3000";
}
