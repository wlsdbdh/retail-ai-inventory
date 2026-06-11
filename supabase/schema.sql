create extension if not exists "pgcrypto";

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  option_text text,
  price integer,
  display_location text,
  sales_status text not null default 'active',
  low_stock_threshold integer not null default 1,
  is_priority boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  image_url text not null,
  image_type text not null default 'main',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists upload_batches (
  id uuid primary key default gen_random_uuid(),
  uploaded_by uuid,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists uploaded_images (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references upload_batches(id) on delete cascade,
  image_url text not null,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists ai_match_results (
  id uuid primary key default gen_random_uuid(),
  uploaded_image_id uuid not null references uploaded_images(id) on delete cascade,
  top_score numeric(5, 4) not null default 0,
  decision_type text not null,
  selected_product_id uuid references products(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists match_candidates (
  id uuid primary key default gen_random_uuid(),
  ai_match_result_id uuid not null references ai_match_results(id) on delete cascade,
  product_id uuid not null references products(id),
  score numeric(5, 4) not null default 0,
  rank integer not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists stock_shortages (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id),
  stock_status text not null default 'out_of_stock',
  process_status text not null default 'unresolved',
  first_detected_at timestamptz not null default now(),
  last_detected_at timestamptz not null default now(),
  count integer not null default 1,
  priority_score integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists replenishment_actions (
  id uuid primary key default gen_random_uuid(),
  shortage_id uuid not null references stock_shortages(id) on delete cascade,
  action_type text not null,
  memo text,
  handled_by uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_product_images_product_id on product_images(product_id);
create index if not exists idx_uploaded_images_batch_id on uploaded_images(batch_id);
create index if not exists idx_ai_match_results_uploaded_image_id on ai_match_results(uploaded_image_id);
create index if not exists idx_match_candidates_result_id on match_candidates(ai_match_result_id);
create index if not exists idx_stock_shortages_product_status on stock_shortages(product_id, process_status);
