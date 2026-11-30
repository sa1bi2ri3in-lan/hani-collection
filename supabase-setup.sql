-- HANI COLLECTION: ku orod SQL Editor ee Supabase
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price numeric(10,2) not null default 0 check (price >= 0),
  description text default '',
  image_url text,
  featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

-- Dadweynuhu waxay arki karaan oo keliya alaabta firfircoon.
drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products"
on public.products for select to anon, authenticated
using (is_active = true);

-- Maamulaha (authenticated) wuxuu maamuli karaa alaabta.
drop policy if exists "Signed in admins can manage products" on public.products;
create policy "Signed in admins can manage products"
on public.products for all to authenticated
using (true) with check (true);

-- Samee Storage bucket product-images (Public = ON) gudaha Storage.
-- Kadib ku dar policies-kan:
drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images"
on storage.objects for select to anon, authenticated
using (bucket_id = 'product-images');

drop policy if exists "Signed in admins can upload product images" on storage.objects;
create policy "Signed in admins can upload product images"
on storage.objects for insert to authenticated
with check (bucket_id = 'product-images');

drop policy if exists "Signed in admins can update product images" on storage.objects;
create policy "Signed in admins can update product images"
on storage.objects for update to authenticated
using (bucket_id = 'product-images') with check (bucket_id = 'product-images');

drop policy if exists "Signed in admins can delete product images" on storage.objects;
create policy "Signed in admins can delete product images"
on storage.objects for delete to authenticated
using (bucket_id = 'product-images');
