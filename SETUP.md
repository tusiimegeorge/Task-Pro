# Task-Pro Setup Guide

## Running in v0

When running in v0, the Supabase environment variables are automatically configured. Just:

1. Click "Publish" or use the preview
2. The app will automatically connect to your Supabase instance

## Running Locally in VS Code

### Step 1: Install Dependencies

\`\`\`bash
npm install
\`\`\`

### Step 2: Configure Environment Variables

1. Copy `.env.local` to create your local environment file
2. Get your Supabase credentials:
   - Go to your Supabase project dashboard
   - Navigate to Settings → API
   - Copy the Project URL and anon/public key
3. Update `.env.local` with your values:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
\`\`\`

### Step 3: Set Up Database

Run the SQL script to create the tasks table:

1. Open `scripts/001_create_tasks_table.sql`
2. Copy the SQL code
3. Go to your Supabase project → SQL Editor
4. Paste and execute the script

### Step 4: Start Development Server

\`\`\`bash
npm run dev
\`\`\`

Open http://localhost:3000 in your browser.

## Troubleshooting

### "Missing Supabase environment variables" Error

This means the environment variables aren't loaded. Make sure:

1. You have a `.env.local` file in the root directory
2. The file contains valid `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. You've restarted the dev server after creating/updating `.env.local`

### Database Connection Issues

1. Verify your Supabase project is active
2. Check that the SQL script ran successfully
3. Ensure Row Level Security (RLS) is enabled on the tasks table

### Authentication Not Working

1. Check that Supabase Auth is enabled in your project
2. Verify email confirmation settings in Supabase Auth settings
3. For development, you may want to disable email confirmation
