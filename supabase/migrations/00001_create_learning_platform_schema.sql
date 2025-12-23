/*
# Create Learning Platform Schema

## 1. New Tables

### profiles
- `id` (uuid, primary key, references auth.users)
- `email` (text, unique)
- `username` (text, unique, not null)
- `full_name` (text)
- `role` (user_role enum: 'user', 'admin', default: 'user')
- `created_at` (timestamptz, default: now())

### courses
- `id` (uuid, primary key, default: gen_random_uuid())
- `title` (text, not null)
- `description` (text)
- `instructor_name` (text, not null)
- `instructor_bio` (text)
- `category` (text, not null)
- `difficulty_level` (text, default: 'Beginner')
- `duration` (text)
- `rating` (numeric, default: 0)
- `thumbnail_url` (text)
- `banner_url` (text)
- `what_you_learn` (text array)
- `curriculum` (jsonb)
- `created_at` (timestamptz, default: now())

### enrollments
- `id` (uuid, primary key, default: gen_random_uuid())
- `user_id` (uuid, references profiles(id), not null)
- `course_id` (uuid, references courses(id), not null)
- `progress` (numeric, default: 0)
- `enrolled_at` (timestamptz, default: now())
- `last_accessed_at` (timestamptz, default: now())
- Unique constraint on (user_id, course_id)

## 2. Security

- Enable RLS on all tables
- Public read access for courses (no RLS needed for public data)
- Profiles: Admin full access, users can view/update own profile
- Enrollments: Users can manage their own enrollments, admins have full access
- Create helper function `is_admin` to check user role
- Auto-sync users to profiles on signup with trigger

## 3. Notes

- First registered user becomes admin automatically
- Username format: username@miaoda.com for authentication
- Courses are publicly readable
- Progress tracking in enrollments table
*/

-- Create user role enum
CREATE TYPE user_role AS ENUM ('user', 'admin');

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE,
  username text UNIQUE NOT NULL,
  full_name text,
  role user_role DEFAULT 'user'::user_role NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  instructor_name text NOT NULL,
  instructor_bio text,
  category text NOT NULL,
  difficulty_level text DEFAULT 'Beginner',
  duration text,
  rating numeric DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  thumbnail_url text,
  banner_url text,
  what_you_learn text[],
  curriculum jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create enrollments table
CREATE TABLE IF NOT EXISTS enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  course_id uuid REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
  progress numeric DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  enrolled_at timestamptz DEFAULT now(),
  last_accessed_at timestamptz DEFAULT now(),
  UNIQUE(user_id, course_id)
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;

-- Helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'admin'::user_role
  );
$$;

-- Profiles policies
CREATE POLICY "Admins have full access to profiles" ON profiles
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Users can view their own profile" ON profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id)
  WITH CHECK (role IS NOT DISTINCT FROM (SELECT role FROM profiles WHERE id = auth.uid()));

-- Enrollments policies
CREATE POLICY "Admins have full access to enrollments" ON enrollments
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Users can view their own enrollments" ON enrollments
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own enrollments" ON enrollments
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own enrollments" ON enrollments
  FOR UPDATE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own enrollments" ON enrollments
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Courses are publicly readable (no RLS)
-- Anyone can view courses without authentication

-- Auto-sync function for new users
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  user_count int;
  extracted_username text;
BEGIN
  SELECT COUNT(*) INTO user_count FROM profiles;
  
  -- Extract username from email (remove @miaoda.com)
  extracted_username := REPLACE(NEW.email, '@miaoda.com', '');
  
  -- Insert profile
  INSERT INTO profiles (id, email, username, role)
  VALUES (
    NEW.id,
    NEW.email,
    extracted_username,
    CASE WHEN user_count = 0 THEN 'admin'::user_role ELSE 'user'::user_role END
  );
  
  RETURN NEW;
END;
$$;

-- Trigger to sync users
DROP TRIGGER IF EXISTS on_auth_user_confirmed ON auth.users;
CREATE TRIGGER on_auth_user_confirmed
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  WHEN (OLD.confirmed_at IS NULL AND NEW.confirmed_at IS NOT NULL)
  EXECUTE FUNCTION handle_new_user();

-- Create public view for profiles
CREATE VIEW public_profiles AS
  SELECT id, username, full_name, role FROM profiles;