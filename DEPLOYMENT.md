# Deploying BudgetBlocks to Hostinger

Requires a Hostinger plan with **Node.js Web Apps** (Business / Cloud hosting). A VPS also works.

## Node.js Web App (recommended)
1. Hostinger hPanel > Websites > Add website > **Node.js Apps** > import from GitHub: `nkwochaprecious38-commits/BudgetBlocks`, branch `main`.
2. Framework preset: Next.js. Node version: 20 or 22.
3. Build command: `npm run build`   Start command: `npm start` (listens on `$PORT`).
4. Add every variable from `.env.example` under Environment Variables (mark the server-only ones accordingly).
5. Deploy, then point your domain at the app and enable SSL.
6. Update Supabase Site URL / Redirect URLs and the Stripe webhook endpoint to the final domain.

## VPS
```bash
git clone https://github.com/nkwochaprecious38-commits/BudgetBlocks.git && cd BudgetBlocks
cp .env.example .env.local   # fill in
npm ci && npm run build
npm i -g pm2 && pm2 start "npm start" --name budgetblocks && pm2 save
```
Put Nginx in front for TLS and proxy to port 3000.

Note: static-only (shared) hosting cannot run this app because auth middleware, the AI route and the Stripe webhook need a Node server.
