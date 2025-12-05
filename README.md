# Notes App

A simple notes application built with Next.js and Supabase.

## Architecture Overview

Next.js 15 App Router with Supabase for authentication and database. Server-side rendering with Server Actions for all CRUD operations. Middleware-based route protection.

## Features

- Email/password authentication (signup & login)
- Middleware-based route protection
- Protected dashboard page
- Full CRUD operations for notes (create, read, update, delete)
- Server-side rendering with Server Actions
- User-specific notes with Row Level Security
- Timestamps on notes

## Getting Started

### Prerequisites

- Node.js 18+
- A Supabase project

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-anon-key
```

You can find these values in your [Supabase project settings](https://supabase.com/dashboard/project/_/settings/api).

### Database Setup

Run this SQL in your Supabase SQL Editor to create the notes table:

```sql
CREATE TABLE notes (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- Allow users to read only their own notes
CREATE POLICY "Users can read own notes"
  ON notes
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Allow users to insert their own notes
CREATE POLICY "Users can insert own notes"
  ON notes
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Allow users to update their own notes
CREATE POLICY "Users can update own notes"
  ON notes
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Allow users to delete their own notes
CREATE POLICY "Users can delete own notes"
  ON notes
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
```

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── auth/
│   │   ├── login/       # Login page
│   │   ├── sign-up/     # Sign up page
│   │   └── confirm/     # Email confirmation handler
│   ├── dashboard/
│   │   ├── page.tsx     # Dashboard page (SSR)
│   │   └── actions.ts   # Server Actions for CRUD
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── ui/              # UI components (shadcn/ui)
│   ├── add-note-form.tsx
│   ├── note-item.tsx
│   ├── auth-button.tsx
│   ├── login-form.tsx
│   ├── logout-button.tsx
│   └── sign-up-form.tsx
├── lib/
│   └── supabase/        # Supabase client configuration
├── middleware.ts        # Route protection middleware
└── types/
    └── database.ts      # Database types
```
