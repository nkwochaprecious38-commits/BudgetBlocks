export const SURFACES = [
  { slug: "workspace", name: "BudgetBlocks Workspace", blurb: "One command center for budgeting, actuals, variance and forecasting. No tab-hopping.", cta: "Explore the Workspace", live: true },
  { slug: "spreadsheets", name: "Excel & Google Sheets", blurb: "Your model stays yours. BudgetBlocks will keep every cell current and traceable.", cta: "Explore spreadsheets", live: false },
  { slug: "chat", name: "Slack & Teams", blurb: "No exports, no screenshots. The answer arrives already reconciled.", cta: "Explore chat", live: false },
  { slug: "presentations", name: "PowerPoint & Google Slides", blurb: "When the numbers change, the deck changes. No re-pastes before the board meeting.", cta: "Explore presentations", live: false },
  { slug: "mcp", name: "AI assistants", blurb: "Every insight maps back to a ledger line, so AI answers are safe to act on.", cta: "Explore AI via MCP", live: false },
  { slug: "bi", name: "BI tools", blurb: "Tableau, Looker and Power BI read the same source of truth as everything else.", cta: "Explore BI", live: false },
];
export const AGENTS = [
  { slug: "data-managers", name: "The Data Managers", blurb: "Mapping, reconciliation and clean, AI-ready data across every source." , cta: "Meet the Data Managers" },
  { slug: "analysts", name: "The Analysts", blurb: "Variance, root cause and ad-hoc answers, drillable to the transaction.", cta: "Meet the Analysts" },
  { slug: "planners", name: "The Planners", blurb: "Forecasts, scenarios and models built and stress-tested alongside you.", cta: "Meet the Planners" },
  { slug: "business-partners", name: "The Business Partners", blurb: "Board packs, dashboards and executive narratives from live data.", cta: "Meet the Business Partners" },
];
export const SOLUTION_GROUPS = [
  { slug: "consolidation-and-close", name: "Consolidation & Close", blurb: "Close the books without the chaos. Automated consolidation on clean, traceable data.",
    items: [["data-consolidation", "Data Consolidation"], ["financial-close", "Financial Close"], ["financial-data-governance", "Financial Data Governance"]] },
  { slug: "reporting-and-analysis", name: "Reporting & Analysis", blurb: "Answers before the meeting starts. Variance explained, drillable to the transaction.",
    items: [["variance-analysis", "Variance Analysis"], ["ad-hoc-reporting", "Ad-Hoc Reporting"], ["executive-reporting", "Executive Reporting"]] },
  { slug: "financial-planning-and-modeling", name: "Planning & Modeling", blurb: "Plan faster than the business moves. Rolling forecasts, drivers and scenarios in minutes.",
    items: [["driver-based-planning", "Driver-Based Planning"], ["revenue-planning-forecasting", "Revenue Planning"], ["cash-flow-forecasting", "Cash Flow Forecasting"], ["capex-planning", "CapEx Planning"], ["scenario-planning", "Scenario Planning"], ["financial-modeling-software", "Financial Modeling"]] },
  { slug: "collaboration-and-business-partnering", name: "Collaboration & Business Partnering", blurb: "One plan the whole business works from. Budgets, headcount and spend in a shared reality.",
    items: [["annual-budget-rolling-forecast", "Annual Budget & Rolling Forecast"], ["headcount-planning", "Headcount Planning"], ["vendor-expense-planning", "Vendor & Expense Planning"]] },
];
export const INDUSTRIES = [
  ["software", "Software"], ["business-services", "Business Services"], ["healthcare", "Healthcare"], ["retail", "Retail"],
  ["financial-services", "Financial Services"], ["manufacturing", "Manufacturing"], ["nonprofits", "Nonprofits"], ["real-estate", "Real Estate"], ["multi-location", "Multi-Location"],
];
export const SOURCES = ["NetSuite", "QuickBooks", "Xero", "Sage Intacct", "Salesforce", "HubSpot", "Workday", "ADP", "Gusto", "Stripe", "Snowflake", "Databricks", "Dynamics 365", "Rippling", "Bill.com", "Brex"];
export const INTEGRATION_CATS = [
  ["ERP & Accounting", "NetSuite, QuickBooks, Xero, Sage Intacct, Dynamics 365"],
  ["HRIS & Payroll", "Workday, ADP, Gusto, Rippling"],
  ["CRM", "Salesforce, HubSpot"],
  ["Data & BI", "Snowflake, Databricks, Tableau, Looker, Power BI"],
  ["Payments & Banking", "Stripe, Bill.com, Brex"],
];

export const NAV = [
  { label: "AI", cols: [
    { h: "AI & Agents", d: "BudgetBlocks AI makes financial data decision-ready across every planning workflow.", links: [["/ai-agents", "Learn more about AI at BudgetBlocks"]] },
    { h: "Agents", d: "Four agent teams, one super agent.", links: [["/ai-agents/data-managers", "The Data Agents", "Clean, governed, AI-ready data."], ["/ai-agents/analysts", "The Analyst Agents", "Understand what happened."], ["/ai-agents/planners", "The Planner Agents", "Build forward-looking models."], ["/ai-agents/business-partners", "The Business Partner Agents", "Turn data into strategic comms."], ["/surfaces/mcp", "BudgetBlocks MCP Server", "The interface for AI assistants."]] },
  ]},
  { label: "Product", cols: [
    { h: "The Agentic Layer", d: "The governed foundation: platform capabilities.", links: [["/platform-overview", "Platform overview"], ["/unified-data", "Unified Data"], ["/business-logic", "Business Logic & Modeling"], ["/ai-agents", "AI Agents & Automation"], ["/security", "Security & Controls"], ["/how-budgetblocks-works", "How it works"]] },
    { h: "Integrations", d: "One card per source category; data flows in from anywhere.", links: [["/integrations", "All integrations"], ["/integrations", "Accounting"], ["/integrations", "CRM"], ["/integrations", "HR and Payroll"], ["/integrations", "Payments"]] },
    { h: "Surfaces", d: "The layer powers every surface.", links: [["/surfaces/workspace", "BudgetBlocks web"], ["/surfaces/spreadsheets", "Excel & Google Sheets"], ["/surfaces/mcp", "AI assistants via MCP"], ["/surfaces/chat", "Slack & Teams"], ["/surfaces/presentations", "PowerPoint & Slides"], ["/surfaces/bi", "BI tools"]] },
  ]},
  { label: "Solutions", cols: [
    ...SOLUTION_GROUPS.map((g) => ({ h: g.name, d: "", links: [...g.items.map(([s, n]) => [`/${s}`, n]), [`/${g.slug}`, "See all →"]] })),
    { h: "Industries", d: "Purpose-built for how each sector runs finance.", links: [...INDUSTRIES.slice(0, 5).map(([s, n]) => [`/industries/${s}`, n]), ["/industries", "See all industries →"]] },
  ]},
  { label: "Resources", cols: [
    { h: "Evaluate", d: "For buyers in-cycle.", links: [["/pricing", "Pricing"], ["/customers", "Customer Stories"], ["/strategic-finance-assessment", "Strategic Finance Assessment"]] },
    { h: "Learn & Support", d: "Guides, resources and help.", links: [["/ebooks", "eBooks & Playbooks"], ["/webinars-videos", "Webinars & Videos"], ["/finance-templates", "Spreadsheet Templates"], ["/glossary", "FP&A Glossary"], ["/developer-center", "Developer Center"], ["/blog", "Blog"]] },
    { h: "Company", d: "About BudgetBlocks, careers and news.", links: [["/about", "About BudgetBlocks"], ["/careers", "Careers"], ["/news", "Newsroom"], ["/partnerships", "Partners"], ["/contact", "Contact"]] },
  ]},
];
export const FOOTER = [
  { h: "Platform", links: [["/platform-overview", "Platform overview"], ["/ai-agents", "AI Agents"], ["/integrations", "Integrations"], ["/security", "Security"], ["/pricing", "Pricing"], ["/how-budgetblocks-works", "How it works"]] },
  { h: "Where you work", links: [["/surfaces/workspace", "BudgetBlocks web"], ["/surfaces/spreadsheets", "Excel & Google Sheets"], ["/surfaces/chat", "Slack & Teams"], ["/surfaces/presentations", "PowerPoint & Slides"], ["/surfaces/bi", "BI tools"], ["/surfaces/mcp", "MCP Server"], ["/surfaces/where-you-work", "See all surfaces"]] },
  { h: "Solutions", links: [["/reporting-and-analysis", "Reporting & analysis"], ["/financial-planning-and-modeling", "Planning & modeling"], ["/consolidation-and-close", "Consolidation & close"], ["/collaboration-and-business-partnering", "Collaboration"], ["/data-management", "Data management"], ["/industries", "Industries"]] },
  { h: "Resources", links: [["/blog", "Blog"], ["/customers", "Customer stories"], ["/webinars-videos", "Webinars & videos"], ["/finance-templates", "Spreadsheet templates"], ["/content-library", "Content library"], ["/glossary", "FP&A glossary"], ["/developer-center", "Developer center"]] },
  { h: "Company", links: [["/about", "About"], ["/careers", "Careers"], ["/partnerships", "Partners"], ["/contact", "Contact"], ["/news", "Newsroom"], ["/signin", "Sign in"], ["/privacy-policy", "Privacy policy"], ["/terms-of-service", "Terms of service"], ["/disclosure-policy", "Disclosure policy"]] },
];
