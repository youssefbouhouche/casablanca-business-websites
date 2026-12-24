create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null,
  config jsonb not null,
  status text not null default 'draft'
    check (status in ('draft', 'concept', 'demo', 'approved', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint clients_slug_format
    check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint clients_category_supported
    check (category in ('dental-clinic', 'restaurant-cafe', 'beauty-salon'))
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_clients_updated_at on public.clients;
create trigger set_clients_updated_at
before update on public.clients
for each row execute function public.set_updated_at();

alter table public.admin_users enable row level security;
alter table public.clients enable row level security;

drop policy if exists "Admin allowlist can read own row" on public.admin_users;
create policy "Admin allowlist can read own row"
on public.admin_users
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Administrator can read clients" on public.clients;
create policy "Administrator can read clients"
on public.clients
for select
to authenticated
using (
  exists (
    select 1
    from public.admin_users
    where admin_users.user_id = auth.uid()
  )
);

drop policy if exists "Administrator can create clients" on public.clients;
create policy "Administrator can create clients"
on public.clients
for insert
to authenticated
with check (
  exists (
    select 1
    from public.admin_users
    where admin_users.user_id = auth.uid()
  )
);

drop policy if exists "Administrator can update clients" on public.clients;
create policy "Administrator can update clients"
on public.clients
for update
to authenticated
using (
  exists (
    select 1
    from public.admin_users
    where admin_users.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.admin_users
    where admin_users.user_id = auth.uid()
  )
);

drop policy if exists "Administrator can delete clients" on public.clients;
create policy "Administrator can delete clients"
on public.clients
for delete
to authenticated
using (
  exists (
    select 1
    from public.admin_users
    where admin_users.user_id = auth.uid()
  )
);

revoke all on table public.admin_users from anon;
revoke all on table public.clients from anon;
grant select on table public.admin_users to authenticated;
grant select, insert, update, delete on table public.clients to authenticated;
