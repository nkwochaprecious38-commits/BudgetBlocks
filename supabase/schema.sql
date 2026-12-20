-- BudgetBlocks schema (all objects prefixed bb_ so it can share a Supabase project with other apps).
-- Run once in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table public.bb_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, company text, created_at timestamptz not null default now()
);
create table public.bb_budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null check (char_length(name) between 1 and 120),
  fiscal_year int not null check (fiscal_year between 2000 and 2100),
  created_at timestamptz not null default now()
);
create table public.bb_budget_lines (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  budget_id uuid not null references public.bb_budgets(id) on delete cascade,
  type text not null check (type in ('revenue','expense')),
  category text not null check (char_length(category) between 1 and 80),
  month date not null,
  amount numeric(14,2) not null check (amount >= 0)
);
create table public.bb_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  budget_id uuid not null references public.bb_budgets(id) on delete cascade,
  type text not null check (type in ('revenue','expense')),
  category text not null check (char_length(category) between 1 and 80),
  date date not null,
  description text,
  amount numeric(14,2) not null check (amount >= 0),
  created_at timestamptz not null default now()
);
create table public.bb_scenarios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  budget_id uuid not null references public.bb_budgets(id) on delete cascade,
  name text not null,
  revenue_growth numeric(6,2) not null default 0,
  expense_change numeric(6,2) not null default 0,
  created_at timestamptz not null default now()
);
create table public.bb_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  status text not null default 'active',
  stripe_session_id text, stripe_customer_id text, amount_total int, updated_at timestamptz not null default now()
);
create table public.bb_ai_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  kind text not null, budget_id uuid, created_at timestamptz not null default now()
);
create table public.bb_contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, subject text not null, message text not null,
  created_at timestamptz not null default now()
);
create index bb_idx_lines_budget on public.bb_budget_lines(budget_id);
create index bb_idx_tx_budget on public.bb_transactions(budget_id, date);
create index bb_idx_ai_user on public.bb_ai_usage(user_id, created_at);

alter table public.bb_profiles enable row level security;
alter table public.bb_budgets enable row level security;
alter table public.bb_budget_lines enable row level security;
alter table public.bb_transactions enable row level security;
alter table public.bb_scenarios enable row level security;
alter table public.bb_subscriptions enable row level security;
alter table public.bb_ai_usage enable row level security;
alter table public.bb_contact_messages enable row level security;

create policy "bb own profile" on public.bb_profiles for all to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "bb own budgets" on public.bb_budgets for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "bb own lines" on public.bb_budget_lines for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "bb own tx" on public.bb_transactions for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "bb own scenarios" on public.bb_scenarios for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
-- Users can only READ their subscription; the verified Stripe webhook (service role) writes it.
create policy "bb read own subscription" on public.bb_subscriptions for select to authenticated using (user_id = auth.uid());
create policy "bb read own ai usage" on public.bb_ai_usage for select to authenticated using (user_id = auth.uid());
create policy "bb log own ai usage" on public.bb_ai_usage for insert to authenticated with check (user_id = auth.uid());
create policy "bb anyone can contact" on public.bb_contact_messages for insert to anon, authenticated with check (true);

-- Explicit grants (RLS still restricts rows)
grant select, insert, update, delete on public.bb_profiles, public.bb_budgets, public.bb_budget_lines, public.bb_transactions, public.bb_scenarios to authenticated;
grant select on public.bb_subscriptions to authenticated;
grant select, insert on public.bb_ai_usage to authenticated;
grant insert on public.bb_contact_messages to anon, authenticated;

-- Private storage for imported CSV files (folder = user id)
insert into storage.buckets (id, name, public) values ('bb-imports', 'bb-imports', false) on conflict do nothing;
create policy "bb import read" on storage.objects for select to authenticated using (bucket_id = 'bb-imports' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "bb import write" on storage.objects for insert to authenticated with check (bucket_id = 'bb-imports' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "bb import delete" on storage.objects for delete to authenticated using (bucket_id = 'bb-imports' and (storage.foldername(name))[1] = auth.uid()::text);
