-- Sponsorship frequency intention + outreach tracking (provider-agnostic)

create type public.intended_frequency as enum (
  'one_time',
  'monthly',
  'quarterly',
  'yearly'
);

alter table public.orders
  add column if not exists intended_frequency public.intended_frequency
    not null default 'one_time',
  add column if not exists next_contact_date date null,
  add column if not exists outreach_complete boolean not null default false;

-- One-time orders are explicitly done for outreach
update public.orders
set
  outreach_complete = true,
  next_contact_date = null
where intended_frequency = 'one_time';

create index if not exists orders_outreach_due_idx
  on public.orders (next_contact_date asc)
  where outreach_complete = false
    and next_contact_date is not null
    and status = 'completed'
    and type = 'sponsorship';
