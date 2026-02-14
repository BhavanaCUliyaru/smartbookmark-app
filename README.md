# Smart Bookmark App

A full-stack Smart Bookmark application built using Next.js and Supabase.

This app allows users to securely log in using Google and manage their personal bookmarks with real-time updates.

---

##  Live Demo

https://your-vercel-url.vercel.app  

(Replace this with your actual Vercel deployment link after deploying.)

---

##  Features

- Google OAuth Login (Supabase Auth)
- Add new bookmarks
- Delete bookmarks
- Private bookmarks per user (Row Level Security)
- Real-time database updates
- Clean and responsive UI

---

## Tech Stack

- Next.js (App Router)
- Supabase (Authentication + PostgreSQL + Realtime)
- Tailwind CSS
- TypeScript

---

##  Database Structure

### Table: `bookmarks`

| Column      | Type      | Description |
|------------|-----------|------------|
| id         | uuid      | Primary Key |
| user_id    | uuid      | Authenticated user ID |
| title      | text      | Bookmark title |
| url        | text      | Bookmark link |
| created_at | timestamp | Created time |

---

##  Security

Row Level Security (RLS) is enabled to ensure:

- Users can only view their own bookmarks
- Users can only insert their own bookmarks
- Users can only delete their own bookmarks

---

##  Authentication

Google Sign-In is implemented using Supabase OAuth.

Users are redirected to Google's account selection page during login.

---

##  Environment Variables

Create a file named `.env.local` in the root directory and add:


NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

You can find these values in:

Supabase → Project Settings → API

---

## Installation (Run Locally)
git clone https://github.com/your-username/smart-bookmark-app.git

cd smart-bookmark-app
npm install
npm run dev


---

##  Challenges Faced

- Configuring Row Level Security (RLS) correctly
- Enabling Realtime publication for the bookmarks table
- Handling OAuth redirect URLs during development and deployment

These issues were resolved by properly configuring Supabase policies, enabling realtime settings, and setting correct redirect URLs.

---

##  Author

Bhavana




