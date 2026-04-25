# Supabase Setup Instructions

## 1. Install Supabase Client

Run this command in your terminal:

```bash
npm install @supabase/supabase-js
```

## 2. Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Create a new project
4. Wait for the project to be provisioned

## 3. Get Your Credentials

1. In your Supabase project dashboard, go to **Settings** > **API**
2. Copy the following:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJ...`)

## 4. Update Environment Variables

Open `.env.local` and replace with your actual credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

## 5. Create Database Table

1. In your Supabase dashboard, go to **SQL Editor**
2. Copy the contents of `supabase-schema.sql`
3. Paste and run the SQL query
4. This will create the `registrations` table with proper structure

## 6. Verify Setup

1. Restart your Next.js development server
2. Test the registration form at `/` (QR Payment Section)
3. Check your Supabase dashboard under **Table Editor** > **registrations** to see the data

## Database Schema

The `registrations` table includes:
- `id`: Auto-incrementing primary key
- `user_id`: Unique user identifier (e.g., USER-1234567890)
- `name`: User's full name
- `email`: User's email address
- `phone`: User's phone number
- `amount`: Payment amount
- `created_at`: Timestamp when record was created
- `updated_at`: Timestamp when record was last updated

## Security

- Row Level Security (RLS) is enabled
- Public can insert new registrations
- Public can read registrations
- You can modify policies in Supabase dashboard under **Authentication** > **Policies**

## Viewing Data

You can view all registrations:
1. In Supabase dashboard: **Table Editor** > **registrations**
2. Via API: Make a GET request to `/api/register`
3. Create a dashboard page (optional - let me know if you need this)
