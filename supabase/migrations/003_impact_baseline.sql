-- Pre-website movement baseline + extra public impact stats

alter table public.impact_counter
  add column if not exists plants_growing_count bigint not null default 0
    check (plants_growing_count >= 0),
  add column if not exists sponsors_count bigint not null default 0
    check (sponsors_count >= 0);

-- Seed from EcoVisionary's existing work before the site launched.
-- Verified website orders continue to increment trees_count (and sponsors on sponsorships).
update public.impact_counter
set
  trees_count = greatest(trees_count, 900),
  plants_growing_count = greatest(plants_growing_count, 780),
  sponsors_count = greatest(sponsors_count, 1),
  updated_at = now()
where id = 1;
