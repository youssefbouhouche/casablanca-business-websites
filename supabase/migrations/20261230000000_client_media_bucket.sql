-- Client media bucket: public read, admin-allowlist write.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'client-media',
  'client-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read client media" on storage.objects;
create policy "Public read client media"
on storage.objects for select
to public
using (bucket_id = 'client-media');

drop policy if exists "Admin upload client media" on storage.objects;
create policy "Admin upload client media"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'client-media'
  and exists (select 1 from public.admin_users where admin_users.user_id = auth.uid())
);

drop policy if exists "Admin update client media" on storage.objects;
create policy "Admin update client media"
on storage.objects for update
to authenticated
using (
  bucket_id = 'client-media'
  and exists (select 1 from public.admin_users where admin_users.user_id = auth.uid())
)
with check (
  bucket_id = 'client-media'
  and exists (select 1 from public.admin_users where admin_users.user_id = auth.uid())
);

drop policy if exists "Admin delete client media" on storage.objects;
create policy "Admin delete client media"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'client-media'
  and exists (select 1 from public.admin_users where admin_users.user_id = auth.uid())
);
