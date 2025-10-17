# Task-Pro - Professional Task Management Application

A modern, full-stack task management application with authentication, deadlines, and smart alerts. Built with React.js, Next.js, and Supabase.

## 🎯 Overview

Task-Pro is a professional-grade task management application featuring user authentication, deadline tracking, drag-and-drop reordering, and intelligent due date alerts. Built to demonstrate modern web development practices and full-stack capabilities.

## ✨ Features

### Core Features
- ✅ **User Authentication** - Secure login and registration with email verification
- ✅ **Create Tasks** - Add tasks with title, description, and optional deadlines
- ✅ **Read Tasks** - View all your tasks with filtering options
- ✅ **Update Tasks** - Edit task details, deadlines, and mark as complete/active
- ✅ **Delete Tasks** - Remove tasks permanently
- ✅ **Persistent Storage** - Tasks stored in Supabase PostgreSQL database

### Advanced Features
- 🎯 **Drag-and-Drop Reordering** - Intuitive task reordering with visual feedback
- 📅 **Deadline Management** - Set deadlines with date/time picker
- 🔔 **Smart Alerts** - Automatic notifications for overdue and due-soon tasks
- 🔍 **Filtering** - Filter tasks by All, Active, or Completed status
- 📊 **Statistics Dashboard** - Real-time stats showing total, active, and completed tasks
- 🔐 **Row Level Security** - Users can only access their own tasks
- 🎨 **Professional UI** - Clean, modern design with dark theme
- ♿ **Accessibility** - Keyboard navigation, screen reader support, and ARIA labels

## 🛠️ Tech Stack

- **Frontend**: React 19, Next.js 15 (App Router), TypeScript
- **Backend**: Next.js API Routes, Supabase (PostgreSQL)
- **Authentication**: Supabase Auth with email/password
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Drag & Drop**: @dnd-kit (modern, accessible DnD library)
- **Icons**: Lucide React
- **Database**: Supabase PostgreSQL with Row Level Security

## 🚀 How to Run

### Prerequisites
- Node.js 18+ installed
- Supabase account and project

### Installation & Setup

1. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Set up Supabase**
   - Connect your Supabase integration in the v0 sidebar (Connect section)
   - The database schema will be created automatically when you run the SQL script

3. **Run the database migration**
   - The SQL script in `scripts/001_create_tasks_table.sql` will be executed automatically
   - This creates the tasks table with Row Level Security policies

4. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## 📁 Project Structure

\`\`\`
├── app/
│   ├── auth/
│   │   ├── login/          # Login page
│   │   ├── sign-up/        # Registration page
│   │   └── sign-up-success/ # Email confirmation page
│   ├── dashboard/          # Protected dashboard page
│   ├── globals.css         # Global styles & theme
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing page
├── components/
│   ├── task-form.tsx       # Task creation form with deadline
│   ├── task-list.tsx       # Task list with DnD and info banner
│   ├── task-item.tsx       # Individual task with deadline display
│   ├── task-filters.tsx    # Filter buttons
│   ├── due-date-alerts.tsx # Alert banners for overdue/due-soon tasks
│   └── ui/                 # shadcn/ui components
├── lib/
│   └── supabase/
│       ├── client.ts       # Browser Supabase client
│       ├── server.ts       # Server Supabase client
│       └── middleware.ts   # Auth middleware utilities
├── types/
│   └── task.ts             # TypeScript interfaces
├── scripts/
│   └── 001_create_tasks_table.sql  # Database schema
└── middleware.ts           # Route protection middleware
\`\`\`

## 🎨 Design Decisions

### Authentication Architecture
- **Supabase Auth**: Industry-standard authentication with email verification
- **Middleware Protection**: Automatic route protection for authenticated pages
- **Row Level Security**: Database-level security ensuring data isolation

### Component Architecture
- **Separation of Concerns**: Each component has a single responsibility
- **Composition**: Small, reusable components composed together
- **Type Safety**: Full TypeScript coverage with strict types

### State Management
- **Local State**: React useState for UI state
- **Server State**: Supabase real-time queries with optimistic updates
- **No External Library**: Kept simple without Redux/Zustand

### Database Design
- **PostgreSQL**: Robust, scalable database with ACID compliance
- **RLS Policies**: Automatic data filtering at database level
- **Indexes**: Optimized queries with proper indexing

### Drag & Drop Implementation
- **@dnd-kit**: Modern, accessible, and performant
- **Keyboard Support**: Full keyboard navigation (Space + Arrows)
- **Touch Support**: Works on mobile devices
- **Visual Feedback**: Clear drag states, info banner, and animations
- **User Guidance**: Prominent banner explaining drag-and-drop feature

### Deadline & Alert System
- **Visual Indicators**: Color-coded borders (red for overdue, yellow for due soon)
- **Alert Banners**: Prominent notifications at top of dashboard
- **Real-time Checking**: Automatic detection of overdue and due-soon tasks
- **Flexible Deadlines**: Optional date/time picker for task scheduling

## 🔍 Key Features Explained

### Smart Due Date Alerts
- **Overdue Tasks**: Red alert banner showing all overdue tasks
- **Due Soon**: Yellow alert banner for tasks due within 24 hours
- **Visual Indicators**: Task cards show deadline status with icons and colors
- **Real-time Updates**: Alerts update automatically as deadlines approach

### Drag-and-Drop Guidance
- **Info Banner**: Clear explanation of drag-and-drop functionality
- **Hover Reveal**: Grip handle appears on hover to indicate draggable items
- **Keyboard Instructions**: Tooltip and banner explain keyboard navigation
- **Accessibility**: Full ARIA support for screen readers

### Security Features
- **Email Verification**: Users must verify email before accessing dashboard
- **Protected Routes**: Middleware automatically redirects unauthenticated users
- **RLS Policies**: Database enforces user data isolation
- **Secure Sessions**: Token refresh handled automatically

## 📝 Usage Guide

### Getting Started
1. **Sign Up**: Create an account with email and password
2. **Verify Email**: Check your email for verification link
3. **Login**: Access your personal dashboard
4. **Add Tasks**: Click the input field to create your first task

### Managing Tasks
- **Add Deadline**: Expand the form to set optional deadline
- **Reorder Tasks**: Hover over tasks to reveal grip handle, then drag
- **Edit Tasks**: Click the edit icon to modify title, description, or deadline
- **Complete Tasks**: Check the checkbox to mark as complete
- **Delete Tasks**: Click the trash icon to remove tasks

### Monitoring Deadlines
- **Check Alerts**: View alert banners at top of dashboard
- **Visual Cues**: Look for red (overdue) or yellow (due soon) borders
- **Task Details**: Deadline shown with calendar icon in each task

## 🔐 Environment Variables

The following environment variables are automatically configured when you connect Supabase:

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL` - Redirect URL for development

## 🚀 Future Enhancements

Potential features for future versions:
- Task categories and tags
- Recurring tasks
- Task priority levels
- Collaborative task sharing
- Mobile app (React Native)
- Email/push notifications
- Task attachments
- Advanced filtering and search
- Task templates
- Time tracking
- Calendar view

## 👤 Tusiime George Trevour

Built with modern web technologies and best practices.

---

**Task-Pro** - Professional task management made simple. Stay organized, meet deadlines, and boost productivity.
