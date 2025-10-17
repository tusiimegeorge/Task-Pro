# Environment Variables Setup Guide

## Problem
You're seeing this error:
\`\`\`
Error: Missing Supabase environment variables
\`\`\`

## Solution

### Step 1: Get Your Supabase Credentials

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project (or create a new one)
3. Click on **Settings** (gear icon in sidebar)
4. Click on **API**
5. You'll see two important values:

   - **Project URL**: Something like `https://abcdefghijk.supabase.co`
   - **anon public key**: A long string starting with `eyJ...`

### Step 2: Update Your .env.local File

1. Open the `.env.local` file in your project root
2. Replace the placeholder values:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-actual-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here
\`\`\`

### Step 3: Restart Your Development Server

1. Stop the server (Ctrl+C in terminal)
2. Run `npm run dev` again
3. The app should now work!

## Visual Guide

\`\`\`
Supabase Dashboard
└── Your Project
    └── Settings ⚙️
        └── API
            ├── Project URL ➜ Copy this to NEXT_PUBLIC_SUPABASE_URL
            └── Project API keys
                └── anon public ➜ Copy this to NEXT_PUBLIC_SUPABASE_ANON_KEY
\`\`\`

## Verification

After setting up, you should see:
- ✅ No error messages in terminal
- ✅ Landing page loads at http://localhost:3000
- ✅ You can sign up and log in
- ✅ Tasks are saved to database

## Still Having Issues?

Make sure:
- [ ] You copied the ENTIRE anon key (it's very long)
- [ ] There are no extra spaces in the .env.local file
- [ ] The file is named exactly `.env.local` (with the dot at the start)
- [ ] The file is in the project root directory (same level as package.json)
- [ ] You restarted the dev server after making changes
