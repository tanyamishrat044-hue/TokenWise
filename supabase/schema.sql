create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  workloads jsonb not null,
  report jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id),
  email text not null,
  company text,
  role text,
  spend_band text,
  intent text not null default 'report'
    check (intent in ('report', 'meterline', 'price_drop')),
  created_at timestamptz not null default now()
);

create table if not exists public.request_windows (
  route text not null,
  client_key text not null,
  window_seconds integer not null,
  window_index bigint not null,
  request_count integer not null default 1,
  primary key (
    route,
    client_key,
    window_seconds,
    window_index
  )
);

create table if not exists public.llm_daily_budget (
  budget_date date primary key,
  reserved_micros bigint not null
    check (reserved_micros between 0 and 5000000)
);

alter table public.reports enable row level security;
alter table public.leads enable row level security;
alter table public.request_windows enable row level security;
alter table public.llm_daily_budget enable row level security;

revoke all on table
  public.reports,
  public.leads,
  public.request_windows,
  public.llm_daily_budget
from public, anon, authenticated;

grant select, insert, update, delete on table
  public.reports,
  public.leads,
  public.request_windows,
  public.llm_daily_budget
to service_role;

create or replace function public.consume_rate_limit(
  p_route text,
  p_client_key text,
  p_limit integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  current_window bigint;
begin
  if p_route not in ('intake', 'lead', 'share')
    or p_client_key is null
    or length(p_client_key) <> 64
    or p_limit is null
    or p_limit < 1
    or p_limit > 1000
    or p_window_seconds is null
    or p_window_seconds < 1
    or p_window_seconds > 86400
  then
    return false;
  end if;

  current_window := floor(
    extract(epoch from clock_timestamp())
    / p_window_seconds
  )::bigint;

  insert into public.request_windows as rw (
    route,
    client_key,
    window_seconds,
    window_index,
    request_count
  )
  values (
    p_route,
    p_client_key,
    p_window_seconds,
    current_window,
    1
  )
  on conflict (
    route,
    client_key,
    window_seconds,
    window_index
  )
  do update
    set request_count = rw.request_count + 1
    where rw.request_count < p_limit;

  return found;
end;
$$;

create or replace function public.reserve_intake_budget(
  p_reserve_micros bigint
)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if p_reserve_micros is null
    or p_reserve_micros <= 0
    or p_reserve_micros > 5000000
  then
    return false;
  end if;

  insert into public.llm_daily_budget as budget (
    budget_date,
    reserved_micros
  )
  values (
    (now() at time zone 'UTC')::date,
    p_reserve_micros
  )
  on conflict (budget_date)
  do update
    set reserved_micros =
      budget.reserved_micros
      + excluded.reserved_micros
    where budget.reserved_micros
      + excluded.reserved_micros <= 5000000;

  return found;
end;
$$;

revoke all on function
  public.consume_rate_limit(text, text, integer, integer)
from public, anon, authenticated;

revoke all on function
  public.reserve_intake_budget(bigint)
from public, anon, authenticated;

grant execute on function
  public.consume_rate_limit(text, text, integer, integer)
to service_role;
grant execute on function
  public.reserve_intake_budget(bigint)
to service_role;
