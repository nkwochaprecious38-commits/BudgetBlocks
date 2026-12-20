-- BudgetBlocks schema. Run once in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, company text, created_at timestamptz not null default now()
);
create table if not exists public.budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null check (char_length(name) between 1 and 120),
  fiscal_year int not null check (fiscal_year between 2000 and 2100),
  created_at timestamptz not null default now()
);
create table if not exists public.budget_lines (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  budget_id uuid not null references public.budgets(id) on delete cascade,
  type text not null check (type in ('revenue','expense')),
  category text not null check (char_length(category) between 1 and 80),
  month date not null,             -- first day of month
  amount numeric(14,2) not null check (amount >= 0)
);
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  budget_id uuid not null references public.budgets(id) on delete cascade,
  type text not null check (type in ('revenue','expense')),
  category text not null check (char_length(category) between 1 and 80),
  date date not null,
  description text,
  amount numeric(14,2) not null check (amount >= 0),
  created_at timestamptz not null default now()
);
create table if not exists public.scenarios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  budget_id uuid not null references public.budgets(id) on delete cascade,
  name text not null,
  revenue_growth numeric(6,2) not null default 0,   -- percent per month applied to forecast months
  expense_change numeric(6,2) not null default 0,   -- percent change applied to expenses
  created_at timestamptz not null default now()
);
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  status text not null default 'active',
  stripe_session_id text, stripe_customer_id text, amount_total int, updated_at timestamptz not null default now()
);
create table if not exists public.ai_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  kind text not null, budget_id uuid, created_at timestamptz not null default now()
);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, subject text not null, message text not null,
  created_at timestamptz not null default now()
);
create index if not exists idx_lines_budget on public.budget_lines(budget_id);
create index if not exists idx_tx_budget on public.transactions(budget_id, date);
create index if not exists idx_ai_user on public.ai_usage(user_id, created_at);

-- RLS
alter table public.profiles enable row level security;
alter table public.budgets enable row level security;
alter table public.budget_lines enable row level security;
alter table public.transactions enable row level security;
alter table public.scenarios enable row level security;
alter table public.subscriptions enable row level security;
alter table public.ai_usage enable row level security;
alter table public.contact_messages enable row level security;

create policy "own profile" on public.profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy "own budgets" on public.budgets for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own lines" on public.budget_lines for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own tx" on public.transactions for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own scenarios" on public.scenarios for all using (user_id = auth.uid()) with check (user_id = auth.uid());
-- Subscriptions: users may only READ. Writes happen via the verified Stripe webhook (service role).
create policy "read own subscription" on public.subscriptions for select using (user_id = auth.uid());
create policy "read own ai usage" on public.ai_usage for select using (user_id = auth.uid());
create policy "log own ai usage" on public.ai_usage for insert with check (user_id = auth.uid());
-- Contact form: anyone may insert, nobody may read via the API.
create policy "anyone can contact" on public.contact_messages for insert to anon, authenticated with check (true);

-- Create profile + free subscription on signup
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, full_name, company) values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company') on conflict do nothing;
  insert into public.subscriptions(user_id, plan) values (new.id, 'free') on conflict do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Backfill for users that existed before this script ran
insert into public.subscriptions(user_id) select id from auth.users on conflict do nothing;

-- Private storage for imported CSV files (folder = user id)
insert into storage.buckets (id, name, public) values ('imports', 'imports', false) on conflict do nothing;
create policy "own import files read" on storage.objects for select using (bucket_id = 'imports' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own import files write" on storage.objects for insert with check (bucket_id = 'imports' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own import files delete" on storage.objects for delete using (bucket_id = 'imports' and (storage.foldername(name))[1] = auth.uid()::text);
