export interface Res { title: string; sub: string; sections: { h: string; p: string[] }[]; cta?: [string, string]; downloads?: [string, string][] }
export const RESOURCES: Record<string, Res> = {
  customers: { title: "Customer stories", sub: "We are early. Instead of invented testimonials, here is how we will share real stories.", sections: [
    { h: "Stories are coming", p: ["BudgetBlocks is a new platform. We only publish customer stories with the customer's permission and real results behind them.", "If you would like to be among the first teams featured, create an account and tell us about your workflow."] }], cta: ["Get started", "/signup"] },
  "strategic-finance-assessment": { title: "Strategic finance assessment", sub: "A short self-check to see where your planning process is leaking time.", sections: [
    { h: "Ten questions to ask your team", p: ["How many versions of the budget exist right now?", "How many days after month-end are actuals reliable?", "Can you trace any reported total to its entries in under a minute?", "How long does a new scenario take to build?", "Who can see which numbers, and how do you know?"] },
    { h: "Scoring yourself", p: ["If you answered 'more than one', 'more than five days', 'no', 'more than a day' and 'I do not know', a governed planning layer will pay for itself quickly."] }], cta: ["Start a budget", "/signup"] },
  ebooks: { title: "eBooks & playbooks", sub: "Practical guides for finance teams, written in plain language.", sections: [
    { h: "Available guides", p: ["The Budget Variance Playbook: a month-end routine for explaining differences.", "Driver-Based Planning in Five Steps: from static budget to living forecast.", "AI Without the Hallucinations: a finance team's guide to deterministic math plus AI narration."] },
    { h: "Delivery", p: ["Guides are written as web articles in the blog and will be offered as downloadable PDFs as they are finalized."] }], cta: ["Read the blog", "/blog"] },
  "webinars-videos": { title: "Webinars & videos", sub: "Walkthroughs of the workspace and planning techniques.", sections: [
    { h: "No recordings yet", p: ["We have not published recordings yet. Sign up to be notified when our first walkthrough is available."] }], cta: ["Get notified", "/signup"] },
  "finance-templates": { title: "Spreadsheet templates", sub: "Start from a ready-made file that imports straight into BudgetBlocks.", sections: [
    { h: "How to use them", p: ["Download a template, fill it in with your figures, then upload it on the Budgets or Actuals page inside the workspace. Column headings must be kept as provided."] }],
    downloads: [["Actuals import template (CSV)", "/templates/actuals-template.csv"], ["Budget lines import template (CSV)", "/templates/budget-template.csv"]], cta: ["Open the workspace", "/signup"] },
  "content-library": { title: "Content library", sub: "Everything we publish, in one place.", sections: [
    { h: "Browse", p: ["Blog articles: /blog", "FP&A glossary: /glossary", "Spreadsheet templates: /finance-templates", "Developer center: /developer-center"] }] },
  "developer-center": { title: "Developer center", sub: "Plain facts about how BudgetBlocks is built and what is open to integrate with.", sections: [
    { h: "Stack", p: ["Next.js and React on the front end, Supabase (PostgreSQL, Auth, Storage) on the back end, and Google's Gemini API for AI commentary."] },
    { h: "Data import", p: ["CSV import is the supported ingestion path today. Public APIs and an MCP server are on the roadmap and not yet available."] }] },
  news: { title: "Newsroom", sub: "Company announcements.", sections: [{ h: "BudgetBlocks launches", p: ["BudgetBlocks is live with budgeting, actuals, variance analysis, scenarios and AI commentary in the web workspace. More surfaces and connectors are planned."] }] },
  careers: { title: "Careers", sub: "We are a small team and not hiring through a formal process yet.", sections: [{ h: "Say hello", p: ["If you love finance software and want to help build it, send a note through the contact page."] }], cta: ["Contact us", "/contact"] },
  partnerships: { title: "Partners", sub: "Accounting firms, fractional CFOs and software vendors.", sections: [{ h: "Work with us", p: ["We are interested in advisors who run planning for several clients, and vendors whose systems our customers use. Reach out through the contact page."] }], cta: ["Contact us", "/contact"] },
  "privacy-policy": { title: "Privacy policy", sub: "How we handle your information.", sections: [
    { h: "What we collect", p: ["Account details (email and name) and the budget and transaction data you enter or import."] },
    { h: "How we use it", p: ["To provide the service. When you request an AI insight, the relevant figures are sent to our AI provider to generate the text, and the call is recorded for usage limits."] },
    { h: "Your controls", p: ["You can delete your records in the app. Contact us to close your account."] },
    { h: "Note", p: ["This is a plain-language summary and should be reviewed by counsel before launch."] }] },
  "terms-of-service": { title: "Terms of service", sub: "The basics of using BudgetBlocks.", sections: [
    { h: "Use of the service", p: ["You are responsible for the data you enter and for decisions made using the service. AI commentary is a draft and must be reviewed."] },
    { h: "Subscriptions", p: ["Paid plans are billed through Stripe. Plan access is activated after verified payment confirmation."] },
    { h: "Note", p: ["This summary should be reviewed by counsel before launch."] }] },
  "disclosure-policy": { title: "Responsible disclosure policy", sub: "Found a security issue? Tell us.", sections: [{ h: "How to report", p: ["Use the contact page with the subject 'Security'. Please do not access other users' data, and give us reasonable time to fix issues before disclosure."] }], cta: ["Contact us", "/contact"] },
};
export const GLOSSARY: [string, string][] = [
  ["Budget", "A plan of expected revenue and expenses for a period."], ["Actuals", "Revenue and expenses that have actually occurred."],
  ["Variance", "The difference between a planned and an actual figure."], ["Favorable variance", "Revenue above plan, or expenses below plan."],
  ["Unfavorable variance", "Revenue below plan, or expenses above plan."], ["Rolling forecast", "A forecast that is extended as each period closes, keeping a constant horizon."],
  ["Driver-based planning", "Building a forecast from the operational drivers behind the numbers, such as growth rate or headcount."], ["Scenario", "A saved set of assumptions used to model an alternative outcome."],
  ["Run rate", "An annualized or projected figure based on recent actuals."], ["Burn rate", "The rate at which a company spends cash, usually per month."],
  ["Runway", "How many months of cash remain at the current burn rate."], ["CapEx", "Capital expenditure: spending on long-lived assets."],
  ["Consolidation", "Combining financial data from multiple entities or sources into one view."], ["FP&A", "Financial planning and analysis."],
];
export const POSTS: Record<string, { title: string; sub: string; body: string[] }> = {
  "how-to-run-a-budget-vs-actual-review": { title: "How to run a budget vs actual review in 30 minutes", sub: "A repeatable monthly routine.", body: ["Start with totals: compare total revenue and total expenses to budget, then rank categories by absolute variance.", "Focus on the three or four categories that explain most of the gap. For each, ask whether the cause is timing, volume, price or a one-off.", "Record a short commentary for each and decide the action: absorb, correct or reforecast.", "Finish by updating the forecast for the remaining months so the next review starts from reality."] },
  "driver-based-budgeting-basics": { title: "Driver-based budgeting: the basics", sub: "Why fewer, better assumptions beat hundreds of hard-coded cells.", body: ["A driver is an assumption that moves many numbers: a growth rate, a hiring pace, a price change.", "Start with two drivers: revenue growth and expense change. Apply them to a base budget and look at the result by month.", "Save each combination as a scenario so you can compare them side by side and discuss the trade-offs rather than the arithmetic."] },
  "using-ai-in-finance-without-losing-control": { title: "Using AI in finance without losing control", sub: "Let code do the math and let the model do the writing.", body: ["Language models are poor calculators. Anything that must be exact, such as totals, variances and forecasts, should be computed deterministically.", "Give the model only the computed figures and ask it for commentary in a fixed structure that you can validate.", "Treat the output as a draft and keep a log of every call so you can answer where a statement came from."] },
};
