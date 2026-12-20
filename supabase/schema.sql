-- BudgetBlocks schema. Every object is prefixed bbx_ so it cannot collide with other apps in this Supabase project. Contains NO drop statements.
-- Run once in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table public.bbx_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, company text, created_at timestamptz not null default now()
);
create table public.bbx_budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null check (char_length(name) between 1 and 120),
  fiscal_year int not null check (fiscal_year between 2000 and 2100),
  created_at timestamptz not null default now()
);
create table public.bbx_budget_lines (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  budget_id uuid not null references public.bbx_budgets(id) on delete cascade,
  type text not null check (type in ('revenue','expense')),
  category text not null check (char_length(category) between 1 and 80),
  month date not null,
  amount numeric(14,2) not null check (amount >= 0)
);
create table public.bbx_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  budget_id uuid not null references public.bbx_budgets(id) on delete cascade,
  type text not null check (type in ('revenue','expense')),
  category text not null check (char_length(category) between 1 and 80),
  date date not null,
  description text,
  amount numeric(14,2) not null check (amount >= 0),
  created_at timestamptz not null default now()
);
create table public.bbx_scenarios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  budget_id uuid not null references public.bbx_budgets(id) on delete cascade,
  name text not null,
  revenue_growth numeric(6,2) not null default 0,
  expense_change numeric(6,2) not null default 0,
  created_at timestamptz not null default now()
);
create table public.bbx_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  status text not null default 'active',
  stripe_session_id text, stripe_customer_id text, amount_total int, updated_at timestamptz not null default now()
);
create table public.bbx_ai_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  kind text not null, budget_id uuid, created_at timestamptz not null default now()
);
create table public.bbx_contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, subject text not null, message text not null,
  created_at timestamptz not null default now()
);
create index bbx_idx_lines_budget on public.bbx_budget_lines(budget_id);
create index bbx_idx_tx_budget on public.bbx_transactions(budget_id, date);
create index bbx_idx_ai_user on public.bbx_ai_usage(user_id, created_at);

alter table public.bbx_profiles enable row level security;
alter table public.bbx_budgets enable row level security;
alter table public.bbx_budget_lines enable row level security;
alter table public.bbx_transactions enable row level security;
alter table public.bbx_scenarios enable row level security;
alter table public.bbx_subscriptions enable row level security;
alter table public.bbx_ai_usage enable row level security;
alter table public.bbx_contact_messages enable row level security;

create policy "bbx own profile" on public.bbx_profiles for all to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "bbx own budgets" on public.bbx_budgets for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "bbx own lines" on public.bbx_budget_lines for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "bbx own tx" on public.bbx_transactions for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "bbx own scenarios" on public.bbx_scenarios for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
-- Users can only READ their subscription; the verified Stripe webhook (service role) writes it.
create policy "bbx read own subscription" on public.bbx_subscriptions for select to authenticated using (user_id = auth.uid());
create policy "bbx read own ai usage" on public.bbx_ai_usage for select to authenticated using (user_id = auth.uid());
create policy "bbx log own ai usage" on public.bbx_ai_usage for insert to authenticated with check (user_id = auth.uid());
create policy "bbx anyone can contact" on public.bbx_contact_messages for insert to anon, authenticated with check (true);

-- Explicit grants (RLS still restricts rows)
grant select, insert, update, delete on public.bbx_profiles, public.bbx_budgets, public.bbx_budget_lines, public.bbx_transactions, public.bbx_scenarios to authenticated;
grant select on public.bbx_subscriptions to authenticated;
grant select, insert on public.bbx_ai_usage to authenticated;
grant insert on public.bbx_contact_messages to anon, authenticated;

-- Private storage for imported CSV files (folder = user id)
insert into storage.buckets (id, name, public) values ('bbx-imports', 'bbx-imports', false) on conflict do nothing;
create policy "bbx import read" on storage.objects for select to authenticated using (bucket_id = 'bbx-imports' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "bbx import write" on storage.objects for insert to authenticated with check (bucket_id = 'bbx-imports' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "bbx import delete" on storage.objects for delete to authenticated using (bucket_id = 'bbx-imports' and (storage.foldername(name))[1] = auth.uid()::text);
