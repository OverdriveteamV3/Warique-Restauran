create extension if not exists pgcrypto;

create type public.member_role as enum ('platform_admin','business_owner','business_admin','staff','customer');
create type public.publication_status as enum ('draft','published','archived');
create type public.payment_status as enum ('pending','paid','failed','partially_refunded','refunded');
create type public.fulfillment_status as enum ('pending','confirmed','preparing','ready_for_pickup','out_for_delivery','completed','cancelled');
create type public.booking_status as enum ('requested','pending_payment','confirmed','completed','cancelled','declined','no_show');

create or replace function public.set_updated_at() returns trigger language plpgsql set search_path = '' as $$ begin new.updated_at = now(); return new; end; $$;

create table public.businesses (
  id uuid primary key default gen_random_uuid(), slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null, tagline text, description text, business_type text not null,
  custom_domain text unique, domain_verified_at timestamptz, currency char(3) not null default 'USD',
  timezone text not null default 'America/New_York', is_demo boolean not null default false,
  published boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.business_members (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  user_id uuid not null references auth.users on delete cascade, role public.member_role not null,
  created_at timestamptz not null default now(), unique(business_id,user_id)
);
create table public.business_settings (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  status public.publication_status not null default 'draft', revision integer not null default 1,
  settings jsonb not null default '{}', published_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique(business_id,status,revision)
);
create unique index one_published_settings on public.business_settings(business_id) where status='published';
create table public.business_features (
  business_id uuid primary key references public.businesses on delete cascade, service_package text not null check(service_package in ('ESSENTIAL','COMMERCE','HOSPITALITY_PRO')),
  menu_enabled boolean not null default true, cart_enabled boolean not null default false, checkout_enabled boolean not null default false,
  booking_enabled boolean not null default false, delivery_enabled boolean not null default false, pickup_enabled boolean not null default false,
  catering_enabled boolean not null default false, events_enabled boolean not null default false, gallery_enabled boolean not null default true,
  customer_accounts_enabled boolean not null default false, loyalty_enabled boolean not null default false, analytics_enabled boolean not null default false,
  updated_at timestamptz not null default now()
);
create table public.business_locations (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  name text not null, address jsonb not null default '{}', phone text, email text, maps_url text, is_mobile boolean not null default false,
  active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.business_hours (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  location_id uuid not null references public.business_locations on delete cascade, weekday smallint not null check(weekday between 0 and 6),
  opens time, closes time, closed boolean not null default false, check(closed or (opens is not null and closes is not null and opens < closes)), unique(location_id,weekday)
);
create table public.business_themes (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  status public.publication_status not null default 'draft', revision integer not null default 1, tokens jsonb not null,
  published_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(business_id,status,revision)
);
create unique index one_published_theme on public.business_themes(business_id) where status='published';
create table public.website_sections (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  status public.publication_status not null default 'draft', section_key text not null, sort_order integer not null default 0,
  enabled boolean not null default true, content jsonb not null default '{}', created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.categories (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  name text not null, slug text not null, description text, image_url text, sort_order integer not null default 0,
  published boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(business_id,slug)
);
create table public.products (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  category_id uuid not null references public.categories on delete restrict, name text not null, slug text not null,
  description text not null default '', short_description text not null default '', base_price_cents integer not null check(base_price_cents>=0),
  image_url text, gallery jsonb not null default '[]', ingredients jsonb not null default '[]', allergens jsonb not null default '[]', dietary_tags jsonb not null default '[]',
  is_featured boolean not null default false, is_seasonal boolean not null default false, is_available boolean not null default true,
  track_inventory boolean not null default false, inventory_quantity integer check(inventory_quantity>=0), sort_order integer not null default 0,
  published boolean not null default true, is_demo boolean not null default false, archived_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(business_id,slug)
);
create table public.product_images (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  product_id uuid not null references public.products on delete cascade, media_asset_id uuid, url text not null, alt_text text not null default '', sort_order integer not null default 0
);
create table public.modifier_groups (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  name text not null, required boolean not null default false, minimum integer not null default 0 check(minimum>=0), maximum integer not null default 1 check(maximum>=minimum)
);
create table public.modifier_options (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  group_id uuid not null references public.modifier_groups on delete cascade, name text not null, price_cents integer not null default 0 check(price_cents>=0), sort_order integer not null default 0
);
create table public.product_modifier_groups (
  product_id uuid not null references public.products on delete cascade, group_id uuid not null references public.modifier_groups on delete cascade,
  sort_order integer not null default 0, primary key(product_id,group_id)
);
create table public.customers (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  user_id uuid references auth.users on delete set null, full_name text, email text not null, phone text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(business_id,email)
);
create table public.customer_addresses (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  customer_id uuid not null references public.customers on delete cascade, label text, address jsonb not null, delivery_instructions text
);
create table public.orders (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete restrict,
  customer_id uuid references public.customers on delete set null, location_id uuid references public.business_locations on delete set null,
  order_number text not null, guest_access_token_hash text, customer_name text not null, customer_email text not null, customer_phone text,
  fulfillment_method text not null check(fulfillment_method in ('pickup','delivery')), scheduled_for timestamptz, delivery_address jsonb,
  subtotal_cents integer not null check(subtotal_cents>=0), discount_cents integer not null default 0, delivery_fee_cents integer not null default 0,
  tax_cents integer not null default 0, tip_cents integer not null default 0, total_cents integer not null check(total_cents>=0), currency char(3) not null,
  payment_status public.payment_status not null default 'pending', fulfillment_status public.fulfillment_status not null default 'pending',
  idempotency_key text not null, notes text, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique(business_id,order_number), unique(business_id,idempotency_key)
);
create table public.order_items (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete restrict,
  order_id uuid not null references public.orders on delete cascade, product_id uuid references public.products on delete restrict,
  product_name_snapshot text not null, unit_price_cents integer not null check(unit_price_cents>=0), quantity integer not null check(quantity between 1 and 99),
  tax_cents integer not null default 0, special_instructions text, created_at timestamptz not null default now()
);
create table public.order_item_modifiers (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete restrict,
  order_item_id uuid not null references public.order_items on delete cascade, group_name_snapshot text not null,
  option_name_snapshot text not null, price_cents_snapshot integer not null check(price_cents_snapshot>=0)
);
create table public.payments (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete restrict,
  order_id uuid not null references public.orders on delete restrict, provider text not null default 'stripe', provider_session_id text unique,
  provider_payment_intent_id text, status public.payment_status not null default 'pending', amount_cents integer not null check(amount_cents>=0), currency char(3) not null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.refunds (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete restrict,
  payment_id uuid not null references public.payments on delete restrict, provider_refund_id text unique, amount_cents integer not null check(amount_cents>0),
  reason text, status text not null default 'pending', created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.booking_types (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  name text not null, slug text not null, description text, duration_minutes integer not null check(duration_minutes>0), maximum_party_size integer not null check(maximum_party_size>0),
  deposit_cents integer not null default 0 check(deposit_cents>=0), automatic_approval boolean not null default true, unique(business_id,slug)
);
create table public.booking_resources (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  booking_type_id uuid references public.booking_types on delete cascade, name text not null, capacity integer not null check(capacity>0), active boolean not null default true
);
create table public.booking_availability (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  resource_id uuid not null references public.booking_resources on delete cascade, weekday smallint not null check(weekday between 0 and 6),
  opens time not null, closes time not null, slot_minutes integer not null default 60 check(slot_minutes>0), capacity integer not null check(capacity>0), check(opens<closes)
);
create table public.booking_blackouts (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  location_id uuid references public.business_locations on delete cascade, starts_at timestamptz not null, ends_at timestamptz not null, reason text, check(starts_at<ends_at)
);
create table public.bookings (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete restrict,
  booking_type_id uuid not null references public.booking_types on delete restrict, resource_id uuid references public.booking_resources on delete restrict,
  customer_id uuid references public.customers on delete set null, customer_name text not null, customer_email text not null, customer_phone text,
  starts_at timestamptz not null, ends_at timestamptz not null, party_size integer not null check(party_size>0), status public.booking_status not null default 'requested',
  notes text, idempotency_key text not null, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique(business_id,idempotency_key), check(starts_at<ends_at)
);
create table public.booking_holds (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  booking_id uuid references public.bookings on delete cascade, resource_id uuid not null references public.booking_resources on delete cascade,
  starts_at timestamptz not null, ends_at timestamptz not null, party_size integer not null check(party_size>0), expires_at timestamptz not null, created_at timestamptz not null default now()
);
create table public.events (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  location_id uuid references public.business_locations on delete set null, name text not null, slug text not null, description text,
  starts_at timestamptz not null, ends_at timestamptz, location_text text, image_url text, rsvp_url text, status public.publication_status not null default 'draft',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(business_id,slug)
);
create table public.discounts (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  code text not null, kind text not null check(kind in ('percentage','fixed')), value integer not null check(value>0),
  minimum_cents integer not null default 0, maximum_redemptions integer, starts_at timestamptz, ends_at timestamptz, active boolean not null default true,
  created_at timestamptz not null default now(), unique(business_id,code), check(kind!='percentage' or value<=10000)
);
create table public.discount_redemptions (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete restrict,
  discount_id uuid not null references public.discounts on delete restrict, order_id uuid references public.orders on delete restrict,
  customer_id uuid references public.customers on delete set null, amount_cents integer not null check(amount_cents>=0), created_at timestamptz not null default now()
);
create table public.delivery_zones (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  postal_code text not null, minimum_cents integer not null default 0, fee_cents integer not null default 0, free_threshold_cents integer,
  maximum_orders_per_slot integer not null default 5, active boolean not null default true, unique(business_id,postal_code)
);
create table public.contact_submissions (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  name text not null, email text not null, phone text, subject text, message text not null, status text not null default 'new', created_at timestamptz not null default now()
);
create table public.catering_inquiries (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  name text not null, email text not null, phone text, event_type text, event_date date, event_location text, guest_count integer check(guest_count>0),
  budget_cents integer check(budget_cents>=0), requested_services jsonb not null default '[]', details text, status text not null default 'new', created_at timestamptz not null default now()
);
create table public.media_assets (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  bucket text not null default 'business-media', path text not null, original_name text not null, alt_text text not null default '', mime_type text not null,
  size_bytes bigint not null check(size_bytes>=0), width integer, height integer, is_public boolean not null default false, created_at timestamptz not null default now(), unique(business_id,path)
);
alter table public.product_images add constraint product_image_media_fk foreign key(media_asset_id) references public.media_assets on delete restrict;
create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  email text not null, status text not null default 'subscribed', created_at timestamptz not null default now(), unique(business_id,email)
);
create table public.webhook_events (
  id uuid primary key default gen_random_uuid(), business_id uuid references public.businesses on delete set null,
  provider text not null, provider_event_id text not null, event_type text not null, payload_hash text not null,
  processed_at timestamptz, processing_error text, created_at timestamptz not null default now(), unique(provider,provider_event_id)
);
create table public.notification_deliveries (
  id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses on delete cascade,
  template text not null, entity_id text not null, recipient text not null, status text not null default 'sending',
  provider_id text, error text, sent_at timestamptz, created_at timestamptz not null default now(), unique(business_id,template,entity_id)
);
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(), business_id uuid references public.businesses on delete set null,
  actor_id uuid references auth.users on delete set null, action text not null, entity_type text not null, entity_id text,
  metadata jsonb not null default '{}', created_at timestamptz not null default now()
);

create index products_catalog_idx on public.products(business_id,category_id,published,sort_order) where archived_at is null;
create index orders_status_date_idx on public.orders(business_id,payment_status,fulfillment_status,created_at desc);
create index bookings_capacity_idx on public.bookings(business_id,resource_id,starts_at,ends_at,status);
create index booking_holds_capacity_idx on public.booking_holds(resource_id,starts_at,ends_at,expires_at);

do $$ declare table_name text; begin
  foreach table_name in array array['businesses','business_settings','business_features','business_locations','business_themes','website_sections','categories','products','customers','orders','payments','refunds','bookings','events'] loop
    execute format('create trigger %I_updated_at before update on public.%I for each row execute function public.set_updated_at()', table_name, table_name);
  end loop;
end $$;
create index events_published_idx on public.events(business_id,status,starts_at);
create index media_business_idx on public.media_assets(business_id,created_at desc);

create or replace function public.is_business_member(target uuid, allowed public.member_role[] default array['platform_admin','business_owner','business_admin','staff']::public.member_role[])
returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.business_members m where m.business_id=target and m.user_id=(select auth.uid()) and m.role=any(allowed))
  or exists(select 1 from public.business_members m where m.user_id=(select auth.uid()) and m.role='platform_admin');
$$;
create or replace function public.owns_customer(target uuid) returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.customers c where c.id=target and c.user_id=(select auth.uid()));
$$;

alter table public.businesses enable row level security;
alter table public.business_members enable row level security;
alter table public.business_settings enable row level security;
alter table public.business_features enable row level security;
alter table public.business_locations enable row level security;
alter table public.business_hours enable row level security;
alter table public.business_themes enable row level security;
alter table public.website_sections enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.modifier_groups enable row level security;
alter table public.modifier_options enable row level security;
alter table public.product_modifier_groups enable row level security;
alter table public.customers enable row level security;
alter table public.customer_addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_item_modifiers enable row level security;
alter table public.payments enable row level security;
alter table public.refunds enable row level security;
alter table public.booking_types enable row level security;
alter table public.booking_resources enable row level security;
alter table public.booking_availability enable row level security;
alter table public.booking_blackouts enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_holds enable row level security;
alter table public.events enable row level security;
alter table public.discounts enable row level security;
alter table public.discount_redemptions enable row level security;
alter table public.delivery_zones enable row level security;
alter table public.contact_submissions enable row level security;
alter table public.catering_inquiries enable row level security;
alter table public.media_assets enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.webhook_events enable row level security;
alter table public.notification_deliveries enable row level security;
alter table public.audit_logs enable row level security;

create policy public_business on public.businesses for select using(published or public.is_business_member(id));
create policy member_business on public.businesses for update using(public.is_business_member(id,array['platform_admin','business_owner','business_admin']::public.member_role[]));
create policy member_read_members on public.business_members for select using(public.is_business_member(business_id));
create policy owner_manage_members on public.business_members for all using(public.is_business_member(business_id,array['platform_admin','business_owner']::public.member_role[]));
create policy published_settings on public.business_settings for select using(status='published' or public.is_business_member(business_id));
create policy manage_settings on public.business_settings for all using(public.is_business_member(business_id,array['platform_admin','business_owner','business_admin']::public.member_role[]));
create policy published_features on public.business_features for select using(true);
create policy manage_features on public.business_features for all using(public.is_business_member(business_id,array['platform_admin','business_owner']::public.member_role[]));
create policy public_locations on public.business_locations for select using(active or public.is_business_member(business_id));
create policy manage_locations on public.business_locations for all using(public.is_business_member(business_id,array['platform_admin','business_owner','business_admin']::public.member_role[]));
create policy public_hours on public.business_hours for select using(true);
create policy manage_hours on public.business_hours for all using(public.is_business_member(business_id,array['platform_admin','business_owner','business_admin']::public.member_role[]));
create policy published_themes on public.business_themes for select using(status='published' or public.is_business_member(business_id));
create policy manage_themes on public.business_themes for all using(public.is_business_member(business_id,array['platform_admin','business_owner','business_admin']::public.member_role[]));
create policy public_sections on public.website_sections for select using(status='published' or public.is_business_member(business_id));
create policy manage_sections on public.website_sections for all using(public.is_business_member(business_id,array['platform_admin','business_owner','business_admin']::public.member_role[]));
create policy public_categories on public.categories for select using(published or public.is_business_member(business_id));
create policy manage_categories on public.categories for all using(public.is_business_member(business_id));
create policy public_products on public.products for select using((published and archived_at is null) or public.is_business_member(business_id));
create policy manage_products on public.products for all using(public.is_business_member(business_id));
create policy public_product_images on public.product_images for select using(true);
create policy manage_product_images on public.product_images for all using(public.is_business_member(business_id));
create policy public_modifier_groups on public.modifier_groups for select using(true);
create policy manage_modifier_groups on public.modifier_groups for all using(public.is_business_member(business_id));
create policy public_modifier_options on public.modifier_options for select using(true);
create policy manage_modifier_options on public.modifier_options for all using(public.is_business_member(business_id));
create policy public_product_groups on public.product_modifier_groups for select using(true);
create policy manage_product_groups on public.product_modifier_groups for all using(public.is_business_member((select business_id from public.products where id=product_id)));
create policy customer_read on public.customers for select using(user_id=(select auth.uid()) or public.is_business_member(business_id));
create policy customer_update on public.customers for update using(user_id=(select auth.uid()) or public.is_business_member(business_id));
create policy customer_addresses on public.customer_addresses for all using(public.owns_customer(customer_id) or public.is_business_member(business_id));
create policy customer_orders on public.orders for select using(public.owns_customer(customer_id) or public.is_business_member(business_id));
create policy staff_orders on public.orders for update using(public.is_business_member(business_id));
create policy customer_order_items on public.order_items for select using(public.is_business_member(business_id) or exists(select 1 from public.orders o where o.id=order_id and public.owns_customer(o.customer_id)));
create policy customer_item_modifiers on public.order_item_modifiers for select using(public.is_business_member(business_id) or exists(select 1 from public.order_items i join public.orders o on o.id=i.order_id where i.id=order_item_id and public.owns_customer(o.customer_id)));
create policy staff_payments on public.payments for select using(public.is_business_member(business_id,array['platform_admin','business_owner','business_admin']::public.member_role[]));
create policy staff_refunds on public.refunds for select using(public.is_business_member(business_id,array['platform_admin','business_owner','business_admin']::public.member_role[]));
create policy public_booking_types on public.booking_types for select using(true);
create policy manage_booking_types on public.booking_types for all using(public.is_business_member(business_id));
create policy public_resources on public.booking_resources for select using(active or public.is_business_member(business_id));
create policy manage_resources on public.booking_resources for all using(public.is_business_member(business_id));
create policy public_availability on public.booking_availability for select using(true);
create policy manage_availability on public.booking_availability for all using(public.is_business_member(business_id));
create policy staff_blackouts on public.booking_blackouts for all using(public.is_business_member(business_id));
create policy customer_bookings on public.bookings for select using(public.owns_customer(customer_id) or public.is_business_member(business_id));
create policy staff_bookings on public.bookings for update using(public.is_business_member(business_id));
create policy staff_holds on public.booking_holds for select using(public.is_business_member(business_id));
create policy public_events on public.events for select using(status='published' or public.is_business_member(business_id));
create policy manage_events on public.events for all using(public.is_business_member(business_id));
create policy staff_discounts on public.discounts for all using(public.is_business_member(business_id,array['platform_admin','business_owner','business_admin']::public.member_role[]));
create policy staff_redemptions on public.discount_redemptions for select using(public.is_business_member(business_id));
create policy staff_zones on public.delivery_zones for all using(public.is_business_member(business_id,array['platform_admin','business_owner','business_admin']::public.member_role[]));
create policy staff_contacts on public.contact_submissions for all using(public.is_business_member(business_id));
create policy staff_catering on public.catering_inquiries for all using(public.is_business_member(business_id));
create policy public_media on public.media_assets for select using(is_public or public.is_business_member(business_id));
create policy manage_media on public.media_assets for all using(public.is_business_member(business_id));
create policy staff_newsletter on public.newsletter_subscribers for select using(public.is_business_member(business_id));
create policy staff_webhooks on public.webhook_events for select using(public.is_business_member(business_id,array['platform_admin','business_owner','business_admin']::public.member_role[]));
create policy staff_notifications on public.notification_deliveries for select using(public.is_business_member(business_id,array['platform_admin','business_owner','business_admin']::public.member_role[]));
create policy staff_audit on public.audit_logs for select using(public.is_business_member(business_id,array['platform_admin','business_owner','business_admin']::public.member_role[]));

insert into storage.buckets(id,name,public) values('business-media','business-media',false) on conflict(id) do nothing;
create policy "tenant media read" on storage.objects for select using(bucket_id='business-media' and public.is_business_member((storage.foldername(name))[1]::uuid));
create policy "tenant media insert" on storage.objects for insert with check(bucket_id='business-media' and public.is_business_member((storage.foldername(name))[1]::uuid));
create policy "tenant media update" on storage.objects for update using(bucket_id='business-media' and public.is_business_member((storage.foldername(name))[1]::uuid));
create policy "tenant media delete" on storage.objects for delete using(bucket_id='business-media' and public.is_business_member((storage.foldername(name))[1]::uuid));

create or replace function public.create_booking(
  p_business uuid, p_type uuid, p_resource uuid, p_start timestamptz, p_end timestamptz, p_party integer,
  p_name text, p_email text, p_phone text, p_notes text, p_key text
) returns public.bookings language plpgsql security definer set search_path='' as $$
declare v_capacity integer; v_used integer; v_booking public.bookings;
begin
  if p_party<=0 or p_start>=p_end or p_start<now() then raise exception 'INVALID_BOOKING'; end if;
  perform pg_advisory_xact_lock(hashtextextended(p_resource::text || ':' || date_trunc('day',p_start)::text,0));
  select capacity into strict v_capacity from public.booking_resources where id=p_resource and business_id=p_business and booking_type_id=p_type and active;
  delete from public.booking_holds where resource_id=p_resource and expires_at<=now();
  select coalesce(sum(party_size),0) into v_used from (
    select party_size from public.bookings where resource_id=p_resource and status in ('requested','pending_payment','confirmed') and starts_at<p_end and ends_at>p_start
    union all select party_size from public.booking_holds where resource_id=p_resource and expires_at>now() and starts_at<p_end and ends_at>p_start
  ) usage;
  if v_used+p_party>v_capacity then raise exception 'CAPACITY_EXCEEDED'; end if;
  if exists(select 1 from public.booking_blackouts where business_id=p_business and starts_at<p_end and ends_at>p_start) then raise exception 'DATE_BLOCKED'; end if;
  insert into public.bookings(business_id,booking_type_id,resource_id,customer_name,customer_email,customer_phone,starts_at,ends_at,party_size,status,notes,idempotency_key)
  values(p_business,p_type,p_resource,p_name,p_email,p_phone,p_start,p_end,p_party,'requested',p_notes,p_key) returning * into v_booking;
  return v_booking;
exception when unique_violation then
  select * into v_booking from public.bookings where business_id=p_business and idempotency_key=p_key; return v_booking;
end; $$;
revoke all on function public.create_booking(uuid,uuid,uuid,timestamptz,timestamptz,integer,text,text,text,text,text) from public;
grant execute on function public.create_booking(uuid,uuid,uuid,timestamptz,timestamptz,integer,text,text,text,text,text) to authenticated,service_role;

create or replace function public.create_order_pending(
  p_order_id uuid, p_business_id uuid, p_customer jsonb, p_fulfillment text, p_scheduled_for timestamptz,
  p_address jsonb, p_quote jsonb, p_items jsonb, p_idempotency_key text
) returns uuid language plpgsql security definer set search_path='' as $$
declare v_customer uuid; v_item jsonb; v_modifier jsonb; v_item_id uuid;
begin
  if not exists(select 1 from public.business_features where business_id=p_business_id and checkout_enabled) then raise exception 'CHECKOUT_DISABLED'; end if;
  if (p_quote->>'total')::integer<0 or jsonb_array_length(p_items)=0 then raise exception 'INVALID_ORDER'; end if;
  insert into public.customers(business_id,full_name,email,phone) values(p_business_id,p_customer->>'name',lower(p_customer->>'email'),p_customer->>'phone')
    on conflict(business_id,email) do update set full_name=excluded.full_name,phone=excluded.phone returning id into v_customer;
  insert into public.orders(id,business_id,customer_id,order_number,customer_name,customer_email,customer_phone,fulfillment_method,scheduled_for,delivery_address,subtotal_cents,discount_cents,delivery_fee_cents,tax_cents,tip_cents,total_cents,currency,idempotency_key)
  values(p_order_id,p_business_id,v_customer,'MB-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,8)),p_customer->>'name',lower(p_customer->>'email'),p_customer->>'phone',p_fulfillment,p_scheduled_for,p_address,(p_quote->>'subtotal')::integer,(p_quote->>'discount')::integer,(p_quote->>'delivery')::integer,(p_quote->>'tax')::integer,(p_quote->>'tip')::integer,(p_quote->>'total')::integer,'USD',p_idempotency_key);
  for v_item in select * from jsonb_array_elements(p_items) loop
    insert into public.order_items(business_id,order_id,product_id,product_name_snapshot,unit_price_cents,quantity,special_instructions)
    values(p_business_id,p_order_id,(v_item->>'product_id')::uuid,v_item->>'name',(v_item->>'unit_price')::integer,(v_item->>'quantity')::integer,v_item->>'instructions') returning id into v_item_id;
    for v_modifier in select * from jsonb_array_elements(coalesce(v_item->'modifiers','[]'::jsonb)) loop
      insert into public.order_item_modifiers(business_id,order_item_id,group_name_snapshot,option_name_snapshot,price_cents_snapshot)
      values(p_business_id,v_item_id,coalesce(v_modifier->>'group','Options'),v_modifier->>'option',(v_modifier->>'price')::integer);
    end loop;
  end loop;
  insert into public.payments(business_id,order_id,amount_cents,currency) values(p_business_id,p_order_id,(p_quote->>'total')::integer,'USD');
  return p_order_id;
exception when unique_violation then
  return (select id from public.orders where business_id=p_business_id and idempotency_key=p_idempotency_key);
end; $$;
revoke all on function public.create_order_pending(uuid,uuid,jsonb,text,timestamptz,jsonb,jsonb,jsonb,text) from public;
grant execute on function public.create_order_pending(uuid,uuid,jsonb,text,timestamptz,jsonb,jsonb,jsonb,text) to service_role;
