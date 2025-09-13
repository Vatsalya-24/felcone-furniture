-- Users are managed by Supabase Auth (auth.users)

-- Profiles (optional extra info)
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  phone text,
  created_at timestamp with time zone default now()
);

-- Uploads for custom furniture
create table if not exists public.uploads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete set null,
  image_url text not null,
  description text,
  validation_status text default 'pending',
  created_at timestamp with time zone default now()
);

-- Cost estimations
create table if not exists public.cost_estimations (
  id uuid primary key default gen_random_uuid(),
  upload_id uuid references public.uploads on delete cascade,
  base_price integer not null,
  materials jsonb not null,
  labor integer not null,
  delivery integer not null,
  total integer not null,
  created_at timestamp with time zone default now()
);

-- Carts
create table if not exists public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade,
  created_at timestamp with time zone default now()
);

create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid references public.carts on delete cascade,
  product_id text not null,
  name text not null,
  price integer not null,
  quantity integer not null default 1,
  metadata jsonb
);

-- Orders
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete set null,  
  status text not null default 'pending',
  total integer not null,
  created_at timestamp with time zone default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders on delete cascade,
  product_id text not null,
  name text not null,
  price integer not null,
  quantity integer not null,
  metadata jsonb
);

-- Payments (record only; integrate provider like Stripe for real payments)
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders on delete cascade,
  provider text not null,
  provider_payment_id text,
  amount integer not null,
  currency text not null default 'USD',
  status text not null default 'created',
  created_at timestamp with time zone default now()
);

-- RLS policies
alter table public.profiles enable row level security;
create policy profiles_select on public.profiles for select using (auth.uid() = id);
create policy profiles_upsert on public.profiles for insert with check (auth.uid() = id);
create policy profiles_update on public.profiles for update using (auth.uid() = id);

alter table public.uploads enable row level security;
create policy uploads_owner_select on public.uploads for select using (auth.uid() = user_id);
create policy uploads_owner_crud on public.uploads for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

alter table public.carts enable row level security;
create policy carts_owner_select on public.carts for select using (auth.uid() = user_id);
create policy carts_owner_crud on public.carts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

alter table public.cart_items enable row level security;
create policy cart_items_by_cart on public.cart_items for all using (exists (select 1 from public.carts c where c.id = cart_id and c.user_id = auth.uid()));

alter table public.orders enable row level security;
create policy orders_owner_select on public.orders for select using (auth.uid() = user_id);
create policy orders_owner_insert on public.orders for insert with check (auth.uid() = user_id);

alter table public.order_items enable row level security;
create policy order_items_by_order on public.order_items for all using (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));

alter table public.payments enable row level security;
create policy payments_by_order on public.payments for select using (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));

-- Auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, created_at)
  values (new.id, new.email, now());
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


