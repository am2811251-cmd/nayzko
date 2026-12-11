create table stores (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique not null,
  approved boolean default false,
  created_at timestamp with time zone default now()
);

create table products (
  id uuid primary key default gen_random_uuid(),
  store_id uuid references stores(id),
  name text not null,
  category text not null,
  condition text not null,
  price numeric not null,
  image_url text,
  product_url text,
  governorate text,
  active boolean default true,
  created_at timestamp with time zone default now()
);
