-- ============================================================================
-- Ember & Oat Cafe — Complete Supabase PostgreSQL Schema + Seed Data
-- Paste this entire file into Supabase Dashboard → SQL Editor → Run
-- ============================================================================

-- Ensure pgcrypto is available for gen_random_uuid()
create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. MENU ITEMS
-- ----------------------------------------------------------------------------
create table if not exists public.menu_items (
  id text primary key,
  name text not null,
  category text not null,
  price numeric(10, 2) not null check (price >= 0),
  kcal integer not null default 0,
  prep_time text not null default '4 min',
  dietary_tags text[] not null default '{}',
  badge text,
  img_url text not null,
  short_desc text not null,
  details text not null,
  ingredients text[] not null default '{}',
  recipe text[] not null default '{}',
  pairings text[] not null default '{}',
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 2. ORDERS & ORDER ITEMS
-- ----------------------------------------------------------------------------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_phone text not null,
  customer_email text not null,
  mode text not null check (mode in ('pickup', 'delivery')),
  pickup_time text,
  delivery_address text,
  payment_method text not null default 'Pay at counter',
  promo_code text,
  subtotal numeric(10, 2) not null default 0,
  discount numeric(10, 2) not null default 0,
  delivery_fee numeric(10, 2) not null default 0,
  total numeric(10, 2) not null check (total >= 0),
  status text not null default 'preparing'
    check (status in ('received', 'preparing', 'ready', 'collected', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  menu_item_id text references public.menu_items(id) on delete set null,
  item_name text not null,
  unit_price numeric(10, 2) not null check (unit_price >= 0),
  qty integer not null check (qty > 0),
  options text default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_user_id on public.orders(user_id);
create index if not exists idx_order_items_order_id on public.order_items(order_id);

-- ----------------------------------------------------------------------------
-- 3. TABLE RESERVATIONS
-- ----------------------------------------------------------------------------
create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  res_date date not null,
  res_time text not null,
  party_size integer not null check (party_size between 1 and 20),
  seating text not null,
  guest_name text not null,
  guest_email text,
  guest_phone text not null,
  special_requests text default '',
  status text not null default 'confirmed'
    check (status in ('confirmed', 'cancelled', 'completed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_reservations_user_id on public.reservations(user_id);
create index if not exists idx_reservations_date on public.reservations(res_date);

-- ----------------------------------------------------------------------------
-- 4. WORKSHOP BOOKINGS (Baker's Diary Sessions)
-- ----------------------------------------------------------------------------
create table if not exists public.workshop_bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  workshop_id text not null,
  workshop_title text not null,
  schedule text not null,
  fee text not null,
  guest_email text,
  status text not null default 'reserved'
    check (status in ('reserved', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists idx_workshops_user_id on public.workshop_bookings(user_id);

-- ----------------------------------------------------------------------------
-- 5. CONTACT MESSAGES
-- ----------------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  topic text not null default 'General question',
  message text not null,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) + SIMPLE WORKING POLICIES
-- ============================================================================
alter table public.menu_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reservations enable row level security;
alter table public.workshop_bookings enable row level security;
alter table public.messages enable row level security;

-- Menu items: public read for everyone
drop policy if exists "Public can read menu items" on public.menu_items;
create policy "Public can read menu items"
  on public.menu_items for select
  using (true);

-- Orders: anyone can place an order (guest or logged in); signed-in users see their own orders
drop policy if exists "Anyone can create orders" on public.orders;
create policy "Anyone can create orders"
  on public.orders for insert
  with check (user_id is null or auth.uid() = user_id);

drop policy if exists "Users can view own orders" on public.orders;
create policy "Users can view own orders"
  on public.orders for select
  using (auth.uid() = user_id);

-- Order items: allow insert during checkout; users read items for their own orders
drop policy if exists "Anyone can create order items" on public.order_items;
create policy "Anyone can create order items"
  on public.order_items for insert
  with check (true);

drop policy if exists "Users can view own order items" on public.order_items;
create policy "Users can view own order items"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id and o.user_id = auth.uid()
    )
  );

-- Reservations: guests or signed-in users can book; signed-in users can view/update their own
drop policy if exists "Anyone can create reservations" on public.reservations;
create policy "Anyone can create reservations"
  on public.reservations for insert
  with check (user_id is null or auth.uid() = user_id);

drop policy if exists "Users can view own reservations" on public.reservations;
create policy "Users can view own reservations"
  on public.reservations for select
  using (auth.uid() = user_id);

drop policy if exists "Users can update own reservations" on public.reservations;
create policy "Users can update own reservations"
  on public.reservations for update
  using (auth.uid() = user_id);

-- Public slot-availability check (returns only true/false, no guest data exposed)
create or replace function public.is_slot_booked(p_date date, p_time text, p_seating text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.reservations
    where res_date = p_date
      and res_time = p_time
      and seating = p_seating
      and status <> 'cancelled'
  );
$$;
grant execute on function public.is_slot_booked(date, text, text) to anon, authenticated;

-- Workshop bookings: guests or signed-in users can reserve; signed-in users manage their own
drop policy if exists "Anyone can create workshop bookings" on public.workshop_bookings;
create policy "Anyone can create workshop bookings"
  on public.workshop_bookings for insert
  with check (user_id is null or auth.uid() = user_id);

drop policy if exists "Users can view own workshop bookings" on public.workshop_bookings;
create policy "Users can view own workshop bookings"
  on public.workshop_bookings for select
  using (auth.uid() = user_id);

drop policy if exists "Users can delete own workshop bookings" on public.workshop_bookings;
create policy "Users can delete own workshop bookings"
  on public.workshop_bookings for delete
  using (auth.uid() = user_id);

-- Messages: anyone can submit the contact form
drop policy if exists "Anyone can send contact messages" on public.messages;
create policy "Anyone can send contact messages"
  on public.messages for insert
  with check (true);

-- Explicit table privileges for Supabase Data API roles (anon & authenticated)
grant usage on schema public to anon, authenticated;

grant select on public.menu_items to anon, authenticated;

grant insert on public.orders to anon, authenticated;
grant select on public.orders to authenticated;

grant insert on public.order_items to anon, authenticated;
grant select on public.order_items to authenticated;

grant insert on public.reservations to anon, authenticated;
grant select, update on public.reservations to authenticated;
revoke select on public.reservations from anon;

grant insert on public.workshop_bookings to anon, authenticated;
grant select, delete on public.workshop_bookings to authenticated;

grant insert on public.messages to anon, authenticated;

-- ============================================================================
-- SEED ALL 14 EMBER & OAT MENU ITEMS
-- ============================================================================
insert into public.menu_items (
  id, name, category, price, kcal, prep_time, dietary_tags, badge, img_url,
  short_desc, details, ingredients, recipe, pairings, sort_order
) values
(
  'flat-white', 'Flat White', 'Hot Coffee', 180, 145, '4 min',
  array['Eggless', 'Gluten-Free'], 'Bestseller',
  'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=1000&q=80',
  'Double ristretto under silky steamed milk.',
  'Pulled short for syrupy sweetness, our house Chikmagalur & Ethiopian blend meets velvety microfoam in a warm 180 ml ceramic cup. Balanced notes of toasted cocoa, caramel, and soft hazelnut without bitterness.',
  array['Double ristretto espresso', 'Fresh steamed milk', 'Velvety microfoam'],
  array['Pull a 36 g double ristretto at 93°C until tiger-striped and syrupy.', 'Steam cold milk to 58°C for glossy, paint-like microfoam.', 'Pour low and steady to finish with a crisp rosette.'],
  array['croissant', 'brownie', 'avo-toast'], 1
),
(
  'cortado', 'Cortado', 'Hot Coffee', 160, 90, '3 min',
  array['Eggless', 'Gluten-Free'], 'Eggless',
  'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80',
  'Equal parts espresso and warm milk. Small and strong.',
  'Cut cleanly with just enough warm milk to soften espresso acidity while letting the roast shine front and centre. Served in a warm Gibraltar glass for an unhurried afternoon boost.',
  array['Double espresso shot', 'Equal warm milk', 'Light foam layer'],
  array['Extract a balanced 40 g double espresso directly into a warmed glass.', 'Texturize milk gently to 55°C with minimal air.', 'Pour 1:1 over the espresso for a punchy, velvety sip.'],
  array['brownie', 'croissant'], 2
),
(
  'hazelnut-latte', 'Hazelnut Latte', 'Hot Coffee', 210, 225, '4 min',
  array['Eggless'], 'House Syrup',
  'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1000&q=80',
  'House hazelnut syrup, espresso, steamed milk.',
  'Comfort in a cup. We roast whole hazelnuts in small batches, steep them with jaggery-kissed sugar syrup, and swirl it straight into espresso and creamy steamed milk.',
  array['Double espresso', 'House hazelnut syrup', 'Steamed milk', 'Crushed toasted hazelnuts'],
  array['Measure 15 ml house-made hazelnut syrup into a pre-warmed mug.', 'Pull fresh espresso directly onto the syrup to bloom the aroma.', 'Top with silky steamed milk and a light hazelnut dust.'],
  array['croissant', 'brownie'], 3
),
(
  'cold-brew', 'Cold Brew', 'Iced Drinks', 220, 15, '2 min',
  array['Vegan', 'Sugar-Free', 'Eggless', 'Gluten-Free'], 'Bestseller',
  'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1000&q=80',
  'Steeped for 18 hours. Clean, low acid, no sugar.',
  'Coarse-ground single-origin beans steeped slowly in filtered cold water for 18 full hours, then double-filtered for a crisp, tea-like finish with dark chocolate and dried cherry notes.',
  array['Single-origin coarse roast', 'Filtered cold water', 'Crystal ice cubes'],
  array['Steep coarsely ground beans at a 1:8 ratio in chilled water for 18 hours.', 'Strain through paper filter for clarity and smooth sweetness.', 'Pour over clear crystal ice and serve chilled.'],
  array['brownie', 'avo-toast', 'croissant'], 4
),
(
  'iced-caramel', 'Iced Caramel Latte', 'Iced Drinks', 240, 240, '4 min',
  array['Eggless'], 'Bestseller',
  'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1000&q=80',
  'Espresso, cold milk and burnt caramel over ice.',
  'Slow-cooked amber caramel with a pinch of sea salt swirled along chilled glass walls, layered with cold milk and crowned by a fresh shot of hot espresso.',
  array['Fresh espresso shot', 'Chilled milk', 'Salted burnt caramel', 'Crystal ice'],
  array['Ribbon salted burnt caramel inside a tall glass packed with ice.', 'Pour cold milk halfway up to build clean creamy layers.', 'Float fresh espresso gently over the top before serving.'],
  array['croissant', 'brownie'], 5
),
(
  'espresso-tonic', 'Orange Espresso Tonic', 'Iced Drinks', 230, 95, '3 min',
  array['Vegan', 'Eggless', 'Gluten-Free'], 'Vegan',
  'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=80',
  'Tonic, orange peel and a fast espresso shot.',
  'Sparkling, citrusy, and bright. Botanical tonic water meets freshly expressed Valencia orange peel and a brisk espresso float for our most refreshing afternoon pick-me-up.',
  array['Chilled tonic water', 'Double espresso', 'Fresh orange peel', 'Ice cubes'],
  array['Fill a highball glass with ice and pour chilled botanical tonic.', 'Express a strip of orange peel over the rim for citrus oils.', 'Slowly float espresso off the back of a bar spoon for a dramatic layer.'],
  array['avo-toast', 'croissant'], 6
),
(
  'masala-chai', 'Masala Chai', 'Tea', 120, 115, '6 min',
  array['Eggless', 'Gluten-Free'], 'Bestseller',
  'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=1000&q=80',
  'Strong black tea simmered with ginger and cardamom.',
  'Made the proper stovetop way in small saucepans — crushed fresh ginger, green cardamom pods, whole clove, and malty Assam CTC leaves simmered gently with creamy milk.',
  array['Assam black tea', 'Fresh crushed ginger', 'Green cardamom', 'Clove', 'Whole milk'],
  array['Lightly crush ginger, green cardamom, and a clove in a mortar.', 'Simmer spices with water and Assam tea leaves until fragrant.', 'Add milk, bring to a slow frothy rise, and strain hot into clay cups.'],
  array['omelette-toast', 'croissant', 'brownie'], 7
),
(
  'matcha-latte', 'Matcha Latte', 'Tea', 210, 155, '4 min',
  array['Eggless', 'Gluten-Free'], 'Gluten-Free',
  'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1000&q=80',
  'Ceremonial-grade matcha whisked into steamed milk.',
  'Vibrant stone-ground Uji matcha whisked traditionally with a bamboo chasen until smooth and frothy, poured over silky milk for natural calm focus with gentle sweetness.',
  array['Ceremonial matcha powder', 'Warm filtered water', 'Steamed milk', 'Light honey drizzle'],
  array['Sift 2 g ceremonial matcha into a bowl to keep it silky smooth.', 'Whisk vigorously with 75°C water in a zig-zag until micro-foam forms.', 'Pour over steamed milk (delicious hot or iced with oat milk).'],
  array['croissant', 'avo-toast'], 8
),
(
  'croissant', 'Butter Croissant', 'Bakery', 140, 295, '3 min',
  array[]::text[], 'Bestseller',
  'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=80',
  'Baked every morning. Crisp outside, open inside.',
  'Slow-fermented for 48 hours and laminated with cultured Normandy-style butter for whisper-thin golden layers and a honeycomb crumb. Warmed lightly before serving.',
  array['Wheat flour', 'Cultured butter', 'Whole milk', 'Sea salt', 'Egg wash'],
  array['Laminate chilled dough with cultured butter across three classic folds.', 'Shape, cold-proof overnight, and brush lightly with golden egg wash.', 'Bake at 200°C until shattered-crisp, amber, and fragrant.'],
  array['flat-white', 'hazelnut-latte', 'masala-chai'], 9
),
(
  'brownie', 'Walnut Brownie', 'Bakery', 160, 340, '2 min',
  array[]::text[], 'Fresh Bake',
  'https://images.unsplash.com/photo-1461009312844-e80697a81cc7?auto=format&fit=crop&w=1000&q=80',
  'Dense, dark chocolate with toasted walnuts.',
  'Baked with 70% single-origin dark couverture, browned butter, and generously folded toasted Kashmiri walnuts for a crinkly crackle top and rich fudgy centre.',
  array['70% dark chocolate', 'Browned butter', 'Toasted walnuts', 'Eggs', 'Wheat flour'],
  array['Melt dark chocolate with nutty browned butter until glossy.', 'Fold in whisked sugar-eggs, flour, cocoa, and toasted walnuts.', 'Bake just until the edges set and top crackles lightly.'],
  array['cold-brew', 'flat-white', 'iced-caramel'], 10
),
(
  'avo-toast', 'Avocado Toast', 'Breakfast/Snacks', 260, 320, '8 min',
  array['Vegan', 'Eggless'], 'Bestseller',
  'https://images.unsplash.com/photo-1540914124281-342587941389?auto=format&fit=crop&w=1000&q=80',
  'Sourdough, smashed avocado, chilli, lime.',
  'Thick-cut country sourdough toasted golden in olive oil, piled with ripe lemon-kissed smashed avocado, toasted sesame, flaky sea salt, and bright chilli flakes.',
  array['Country sourdough', 'Ripe avocado', 'Fresh lime juice', 'Chilli flakes', 'Toasted sesame', 'Olive oil'],
  array['Toast a thick slab of country sourdough until crisp along the crust.', 'Smash ripe avocado coarsely with lime juice and flaky sea salt.', 'Top generously with chilli flakes, toasted sesame, and olive oil.'],
  array['flat-white', 'cold-brew', 'matcha-latte'], 11
),
(
  'omelette-toast', 'Masala Omelette Toast', 'Breakfast/Snacks', 220, 365, '10 min',
  array[]::text[], 'All-Day',
  'https://images.unsplash.com/photo-1563690449029-d6e1b8d6003d?auto=format&fit=crop&w=1000&q=80',
  'Spiced three-egg omelette on buttered toast.',
  'Fluffy three-egg street-style omelette folded with finely diced shallots, green chilli, ripe tomato, fresh coriander, and toasted cumin on warm buttered sourdough.',
  array['Free-range eggs', 'Red onion', 'Green chilli', 'Tomato', 'Fresh coriander', 'Buttered toast'],
  array['Whisk three eggs with chopped onions, tomato, chilli, turmeric, and coriander.', 'Cook softly in a knob of melted butter so the edges stay lacy.', 'Slide straight onto crisp buttered sourdough and serve hot.'],
  array['masala-chai', 'cortado', 'cold-brew'], 12
),
(
  'breakfast-combo', 'Morning Combo', 'Combos', 320, 440, '5 min',
  array[]::text[], 'Before 11 AM',
  'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=80',
  'Any hot coffee with a butter croissant.',
  'Our classic early-morning pairing: a freshly pulled hot coffee of your choice served alongside a flaky warm butter croissant fresh out of the deck oven.',
  array['Choice of hot coffee', 'Fresh butter croissant', 'Steamed milk', 'Cultured butter'],
  array['Warm a morning-baked butter croissant to revive the flaky crust.', 'Pull fresh espresso and steam silky milk to match your style.', 'Serve side by side before 11 AM while the pastry is at its peak.'],
  array['avo-toast', 'brownie'], 13
),
(
  'study-pair', 'Study Pair', 'Combos', 380, 355, '3 min',
  array[]::text[], 'Weekdays',
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80',
  'Cold brew with a walnut brownie.',
  'Built for deep work afternoons: our smooth 18-hour cold brew balanced beside a rich, nutty dark chocolate walnut brownie for steady energy without the sugar crash.',
  array['18-hour cold brew', 'Dark chocolate brownie', 'Toasted walnuts', 'Crystal ice'],
  array['Pour chilled double-filtered cold brew generously over crystal ice.', 'Plate a room-temperature fudgy walnut brownie alongside.', 'Find a power-outlet table and enjoy your weekday focus combo.'],
  array['avo-toast', 'flat-white'], 14
)
on conflict (id) do update set
  name = excluded.name,
  category = excluded.category,
  price = excluded.price,
  kcal = excluded.kcal,
  prep_time = excluded.prep_time,
  dietary_tags = excluded.dietary_tags,
  badge = excluded.badge,
  img_url = excluded.img_url,
  short_desc = excluded.short_desc,
  details = excluded.details,
  ingredients = excluded.ingredients,
  recipe = excluded.recipe,
  pairings = excluded.pairings,
  sort_order = excluded.sort_order;


-- ============================================================================
-- STEP 3: ADMIN DASHBOARD ACCESS & ORDER STATUS UPDATES
-- ============================================================================
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = 'vishakhaghira17@gmail.com';
$$;
grant execute on function public.is_admin() to authenticated;

-- Allow pending & completed alongside existing order statuses
alter table public.orders drop constraint if exists orders_status_check;
alter table public.orders
  add constraint orders_status_check
  check (status in ('pending', 'received', 'preparing', 'ready', 'collected', 'completed', 'cancelled'));

-- Additional table privileges for authenticated admin actions
grant update on public.orders to authenticated;
grant insert, update, delete on public.menu_items to authenticated;
grant select on public.messages to authenticated;
grant update on public.workshop_bookings to authenticated;

-- Admin RLS policies (strictly restricted to vishakhaghira17@gmail.com)
drop policy if exists "Admin can manage menu items" on public.menu_items;
create policy "Admin can manage menu items"
  on public.menu_items for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin can view all orders" on public.orders;
create policy "Admin can view all orders"
  on public.orders for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admin can update all orders" on public.orders;
create policy "Admin can update all orders"
  on public.orders for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin can view all order items" on public.order_items;
create policy "Admin can view all order items"
  on public.order_items for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admin can view all reservations" on public.reservations;
create policy "Admin can view all reservations"
  on public.reservations for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admin can update all reservations" on public.reservations;
create policy "Admin can update all reservations"
  on public.reservations for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin can view all workshop bookings" on public.workshop_bookings;
create policy "Admin can view all workshop bookings"
  on public.workshop_bookings for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admin can update all workshop bookings" on public.workshop_bookings;
create policy "Admin can update all workshop bookings"
  on public.workshop_bookings for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin can delete all workshop bookings" on public.workshop_bookings;
create policy "Admin can delete all workshop bookings"
  on public.workshop_bookings for delete
  to authenticated
  using (public.is_admin());

drop policy if exists "Admin can read contact messages" on public.messages;
create policy "Admin can read contact messages"
  on public.messages for select
  to authenticated
  using (public.is_admin());
