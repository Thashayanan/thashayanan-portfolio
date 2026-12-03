/*
# Create contact_messages table

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - sender's full name
  - `email` (text, not null) - sender's email address
  - `subject` (text, not null) - message subject
  - `message` (text, not null) - message body
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT only to `anon` and `authenticated` — visitors can submit
  messages but nobody can read, update, or delete them through the public
  API. The site owner reads messages via the Supabase dashboard.
- Insert policy enforces basic length limits server-side so empty or
  oversized spam payloads are rejected at the database level.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON contact_messages;

CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 2 AND 120
  AND char_length(email) BETWEEN 5 AND 254
  AND char_length(subject) BETWEEN 2 AND 200
  AND char_length(message) BETWEEN 10 AND 5000
);
