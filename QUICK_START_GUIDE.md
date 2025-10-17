# 🚀 Task-Pro - Complete Setup Guide

## Prerequisites

Before you begin, make sure you have:
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **VS Code** (recommended) - [Download here](https://code.visualstudio.com/)
- **Supabase Account** (free) - [Sign up here](https://supabase.com/)

---

## Step 1: Download the Project

### Option A: From v0 (Recommended)
1. In the v0 chat interface, find the code block
2. Click the **three dots (⋯)** in the top right corner
3. Select **"Download ZIP"**
4. Extract the ZIP file to your desired location

### Option B: From GitHub
1. Clone the repository if you pushed it to GitHub
2. Run: `git clone <your-repo-url>`

---

## Step 2: Open in VS Code

1. Open **VS Code**
2. Click **File → Open Folder**
3. Navigate to the extracted `task-pro` folder
4. Click **Select Folder**

You should see this structure:
\`\`\`
task-pro/
├── app/
├── components/
├── lib/
├── scripts/
├── .env.local          ← Important!
├── package.json
└── README.md
\`\`\`

---

## Step 3: Set Up Supabase Credentials

### 3.1 Get Your Supabase Credentials

1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. **Create a new project** (if you don't have one):
   - Click **"New Project"**
   - Enter project name: `task-pro`
   - Create a strong database password
   - Choose a region close to you
   - Click **"Create new project"** (wait 2-3 minutes)

3. Once created, go to **Settings** (gear icon in sidebar)
4. Click **API** in the settings menu
5. You'll see two important values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

### 3.2 Add Credentials to .env.local

1. In VS Code, open the `.env.local` file (in the root folder)
2. Replace the placeholder values with your actual credentials:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here
\`\`\`

3. **Save the file** (Ctrl+S or Cmd+S)

**⚠️ Important:** 
- Don't add quotes around the values
- Don't add spaces
- Make sure there's no trailing spaces

---

## Step 4: Install Dependencies

1. Open the **integrated terminal** in VS Code:
   - Menu: **Terminal → New Terminal**
   - Or press: **Ctrl+`** (backtick)

2. Run the installation command:

\`\`\`bash
npm install
\`\`\`

This will install all required packages (React, Next.js, Supabase, etc.). It takes 1-2 minutes.

You should see output like:
\`\`\`
added 324 packages in 45s
\`\`\`

---

## Step 5: Set Up the Database

### 5.1 Run the SQL Script

1. In VS Code, open `scripts/001_create_tasks_table.sql`
2. Copy all the SQL code (Ctrl+A, then Ctrl+C)
3. Go to your Supabase dashboard
4. Click **SQL Editor** in the left sidebar
5. Click **"New query"**
6. Paste the SQL code
7. Click **"Run"** (or press Ctrl+Enter)

You should see: ✅ **Success. No rows returned**

### 5.2 Verify the Table

1. In Supabase, click **Table Editor** in the sidebar
2. You should see a new table called **`tasks`**
3. Click on it to see the columns: `id`, `user_id`, `title`, `description`, `status`, `deadline`, `position`, `created_at`, `updated_at`

---

## Step 6: Start the Development Server

1. In the VS Code terminal, run:

\`\`\`bash
npm run dev
\`\`\`

2. Wait for the server to start. You'll see:

\`\`\`
▲ Next.js 15.x.x
- Local:        http://localhost:3000
- Network:      http://192.168.x.x:3000

✓ Starting...
✓ Ready in 2.5s
\`\`\`

3. **Open your browser** and go to: **http://localhost:3000**

---

## Step 7: Create Your Account

1. You should see the **Task-Pro landing page**
2. Click **"Get Started"** or **"Sign In"**
3. Click **"Sign up"** to create a new account
4. Enter your email and password (minimum 6 characters)
5. Click **"Sign Up"**

### Email Confirmation

6. Check your email inbox for a confirmation email from Supabase
7. Click the confirmation link
8. You'll be redirected back to Task-Pro
9. You're now logged in! 🎉

---

## Step 8: Start Using Task-Pro

### Create Your First Task

1. In the dashboard, you'll see the task form
2. Enter a task title (required)
3. Add a description (optional)
4. Set a deadline using the date/time picker
5. Click **"Add Task"**

### Task Features

- ✅ **Toggle Status**: Click the checkbox to mark complete/active
- ✏️ **Edit Task**: Click the edit icon to modify title/description/deadline
- 🗑️ **Delete Task**: Click the trash icon to remove
- 🔄 **Drag & Drop**: Hover over a task to see the grip handle, then drag to reorder

### Deadline Alerts

- **Red banner**: Shows overdue tasks
- **Yellow banner**: Shows tasks due within 24 hours
- **Red badge**: On individual overdue tasks
- **Yellow badge**: On tasks due soon

### Filtering

- **All Tasks**: Shows everything
- **Active**: Shows incomplete tasks only
- **Completed**: Shows finished tasks only

---

## Troubleshooting

### Issue: "Environment variables not found"

**Solution:**
1. Make sure `.env.local` exists in the root folder
2. Check that the values are correct (no quotes, no spaces)
3. Restart the dev server: Press `Ctrl+C`, then run `npm run dev` again

### Issue: "Failed to fetch tasks"

**Solution:**
1. Make sure you ran the SQL script in Supabase
2. Check that the `tasks` table exists in Table Editor
3. Verify your Supabase credentials are correct

### Issue: Port 3000 already in use

**Solution:**
Run on a different port:
\`\`\`bash
npm run dev -- -p 3001
\`\`\`
Then open: http://localhost:3001

### Issue: Can't see .env.local file

**Solution:**
1. In VS Code, press `Ctrl+Shift+P`
2. Type "settings"
3. Search for "files exclude"
4. Make sure `.env*` is not in the exclude list

### Issue: Email confirmation not working

**Solution:**
1. Check your spam folder
2. In Supabase dashboard, go to **Authentication → Settings**
3. Make sure **"Enable email confirmations"** is checked
4. For development, you can disable email confirmation temporarily

---

## Development Tips

### Hot Reload
The app automatically reloads when you save changes to files. No need to restart the server.

### View Console Logs
Open browser DevTools (F12) to see console logs and debug information.

### Stop the Server
Press `Ctrl+C` in the terminal to stop the development server.

### Database Changes
If you modify the database schema, create a new SQL file like `002_add_new_column.sql` and run it in Supabase SQL Editor.

---

## Project Structure

\`\`\`
task-pro/
├── app/
│   ├── auth/              # Authentication pages
│   │   ├── login/         # Login page
│   │   ├── sign-up/       # Registration page
│   │   └── sign-up-success/ # Success confirmation
│   ├── dashboard/         # Main app (protected)
│   ├── page.tsx           # Landing page (public)
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
│
├── components/
│   ├── task-form.tsx      # Create/edit task form
│   ├── task-list.tsx      # Drag-and-drop task list
│   ├── task-item.tsx      # Individual task component
│   ├── task-filters.tsx   # Filter buttons
│   ├── due-date-alerts.tsx # Deadline alert banners
│   └── ui/                # shadcn/ui components
│
├── lib/
│   └── supabase/          # Supabase client utilities
│       ├── client.ts      # Browser client
│       ├── server.ts      # Server client
│       └── middleware.ts  # Middleware client
│
├── scripts/
│   └── 001_create_tasks_table.sql # Database schema
│
├── types/
│   └── task.ts            # TypeScript type definitions
│
├── middleware.ts          # Auth route protection
├── .env.local             # Environment variables (DO NOT COMMIT)
├── package.json           # Dependencies
└── README.md              # Documentation
\`\`\`

---

## Next Steps

### Customize the App
- Modify colors in `app/globals.css`
- Add new features in `app/dashboard/page.tsx`
- Create new components in `components/`

### Deploy to Production
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click **"New Project"**
4. Import your GitHub repository
5. Add environment variables in Vercel dashboard
6. Deploy!

### Add More Features
- Task categories/tags
- Task priority levels
- Recurring tasks
- Task sharing with other users
- Email notifications for due tasks

---

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review the error message in the terminal
3. Check browser console (F12) for client-side errors
4. Verify Supabase dashboard for database issues

---

## Summary Checklist

- [ ] Node.js installed
- [ ] Project downloaded and opened in VS Code
- [ ] Supabase project created
- [ ] `.env.local` file updated with credentials
- [ ] Dependencies installed (`npm install`)
- [ ] Database table created (SQL script run)
- [ ] Dev server started (`npm run dev`)
- [ ] Account created and email confirmed
- [ ] First task created successfully

**Congratulations! You're now ready to use Task-Pro! 🎉**
\`\`\`

```env file="" isHidden
