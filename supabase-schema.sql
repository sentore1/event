-- Create registrations table in Supabase
-- Run this SQL in your Supabase SQL Editor

CREATE TABLE IF NOT EXISTS registrations (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on user_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_registrations_user_id ON registrations(user_id);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_registrations_email ON registrations(email);

-- Enable Row Level Security (RLS)
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public inserts (for registration)
CREATE POLICY "Allow public inserts" ON registrations
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Create policy to allow public reads (for viewing registrations)
CREATE POLICY "Allow public reads" ON registrations
  FOR SELECT
  TO public
  USING (true);

-- Optional: Create policy to allow updates (if needed)
CREATE POLICY "Allow public updates" ON registrations
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);
