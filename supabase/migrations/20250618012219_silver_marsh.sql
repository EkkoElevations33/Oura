/*
  # Create newsletter_subscribers table

  1. New Tables
    - `newsletter_subscribers`
      - `id` (uuid, primary key)
      - `email` (text, not null, unique)
      - `first_name` (text)
      - `last_name` (text)
      - `phone` (text)
      - `welcome_gift` (text)
      - `source` (text)
      - `consent` (boolean, default true)
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz)
  2. Security
    - Enable RLS on `newsletter_subscribers` table
    - Add policy for authenticated users to read all data
    - Add policy for authenticated users to insert data
    - Add policy for anon users to insert data
*/

-- Create table if not exists
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  first_name text,
  last_name text,
  phone text,
  welcome_gift text,
  source text,
  consent boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz
);

-- Enable Row Level Security
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Policy for authenticated users to read all data
CREATE POLICY "Allow authenticated users to read all newsletter subscribers"
  ON newsletter_subscribers
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy for authenticated users to insert data
CREATE POLICY "Allow authenticated users to insert newsletter subscribers"
  ON newsletter_subscribers
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy for anonymous users to insert data
CREATE POLICY "Allow anonymous users to insert newsletter subscribers"
  ON newsletter_subscribers
  FOR INSERT
  TO anon
  WITH CHECK (true);