-- Structured storage for pre-registration inquiries (/inscriere) and contact form messages (/contact)
create table if not exists contact_messages (
  id text primary key,
  name text not null,
  email text not null,
  phone text,
  country text,
  address text,
  profession text,
  category_code text,
  topic text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table contact_messages enable row level security;

create policy "contact_messages staff read"
  on contact_messages
  for select
  using (is_staff(auth.uid()));
