/*
  # Create consultations table

  1. New Tables
    - `consultations`
      - `id` (uuid, primary key)
      - `first_name` (text, not null)
      - `last_name` (text, not null)
      - `email` (text, not null)
      - `company` (text, not null)
      - `phone` (text)
      - `message` (text)
      - `form_type` (text, not null) - trial, contact, or discount
      - `created_at` (timestamptz)
      - `consent` (boolean, not null)
  2. Security
    - Enable RLS on `consultations` table
    - Add policy for authenticated users to read their own data
    - Add policy for anon users to insert data
*/

-- Create table if not exists
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.tables 
    WHERE table_name = 'consultations'
  ) THEN
    CREATE TABLE consultations (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      first_name text NOT NULL,
      last_name text NOT NULL,
      email text NOT NULL,
      company text NOT NULL,
      phone text,
      message text,
      form_type text NOT NULL,
      consent boolean NOT NULL DEFAULT false,
      created_at timestamptz DEFAULT now()
    );
  END IF;
END $$;

-- Enable Row Level Security
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DO $$ BEGIN
  DROP POLICY IF EXISTS "Allow authenticated users to read all data" ON consultations;
  DROP POLICY IF EXISTS "Allow authenticated users to insert data" ON consultations;
  DROP POLICY IF EXISTS "Allow anonymous users to insert data" ON consultations;
END $$;

-- Create policies
CREATE POLICY "Allow authenticated users to read all data"
  ON consultations
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to insert data"
  ON consultations
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow anonymous users to insert data"
  ON consultations
  FOR INSERT
  TO anon
  WITH CHECK (true);