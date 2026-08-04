-- EcoVisionary commerce tables (run in Supabase SQL editor or via CLI)

create type public.order_type as enum ('purchase', 'sponsorship');

create type public.order_status as enum (
  'pending',
  'pending_manual_verification',
  'completed',
  'failed'
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  type public.order_type not null,
  item_ref text not null,
  amount numeric(12, 2) not null check (amount > 0),
  currency text not null default 'USD',
  status public.order_status not null default 'pending',
  reference_id text not null unique,
  description text,
  buyer_phone text,
  buyer_email text,
  confirmation_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_status_idx on public.orders (status);
create index if not exists orders_created_at_idx on public.orders (created_at desc);

create table if not exists public.impact_counter (
  id int primary key default 1 check (id = 1),
  trees_count bigint not null default 0 check (trees_count >= 0),
  updated_at timestamptz not null default now()
);

insert into public.impact_counter (id, trees_count)
values (1, 0)
on conflict (id) do nothing;
