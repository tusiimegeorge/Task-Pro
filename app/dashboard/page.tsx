"use client"

import { useState, useEffect } from "react"
import { TaskList } from "@/components/task-list"
import { TaskForm } from "@/components/task-form"
import { TaskFilters } from "@/components/task-filters"
import { DueDateAlerts } from "@/components/due-date-alerts"
import { CheckSquare, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import type { Task } from "@/types/task"

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all")
  const [isLoading, setIsLoading] = useState(true)
  const [userEmail, setUserEmail] = useState<string>("")
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    fetchUser()
    fetchTasks()
  }, [])

  const fetchUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (user) {
      setUserEmail(user.email || "")
    }
  }

  const fetchTasks = async () => {
    try {
      const { data, error } = await supabase.from("tasks").select("*").order("position", { ascending: true })

      if (error) throw error

      const mappedTasks: Task[] = (data || []).map((task) => ({
        id: task.id,
        user_id: task.user_id,
        title: task.title,
        description: task.description,
        status: task.status,
        deadline: task.deadline,
        position: task.position,
        createdAt: task.created_at,
        updatedAt: task.updated_at,
      }))

      setTasks(mappedTasks)
    } catch (error) {
      console.error("Failed to fetch tasks:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const addTask = async (title: string, description: string, deadline?: string) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) return

      const newPosition = tasks.length > 0 ? Math.max(...tasks.map((t) => t.position)) + 1 : 0

      const { data, error } = await supabase
        .from("tasks")
        .insert({
          user_id: user.id,
          title,
          description: description || null,
          status: "active",
          deadline: deadline || null,
          position: newPosition,
        })
        .select()
        .single()

      if (error) throw error

      const newTask: Task = {
        id: data.id,
        user_id: data.user_id,
        title: data.title,
        description: data.description,
        status: data.status,
        deadline: data.deadline,
        position: data.position,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      }

      setTasks([...tasks, newTask])
    } catch (error) {
      console.error("Failed to add task:", error)
    }
  }

  const updateTask = async (id: string, updates: Partial<Task>) => {
    try {
      const { data, error } = await supabase
        .from("tasks")
        .update({
          title: updates.title,
          description: updates.description,
          status: updates.status,
          deadline: updates.deadline,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        .select()
        .single()

      if (error) throw error

      const updatedTask: Task = {
        id: data.id,
        user_id: data.user_id,
        title: data.title,
        description: data.description,
        status: data.status,
        deadline: data.deadline,
        position: data.position,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      }

      setTasks(tasks.map((task) => (task.id === id ? updatedTask : task)))
    } catch (error) {
      console.error("Failed to update task:", error)
    }
  }

  const deleteTask = async (id: string) => {
    try {
      const { error } = await supabase.from("tasks").delete().eq("id", id)

      if (error) throw error

      setTasks(tasks.filter((task) => task.id !== id))
    } catch (error) {
      console.error("Failed to delete task:", error)
    }
  }

  const reorderTasks = async (reorderedTasks: Task[]) => {
    setTasks(reorderedTasks)

    try {
      const updates = reorderedTasks.map((task, index) => ({
        id: task.id,
        position: index,
      }))

      for (const update of updates) {
        await supabase.from("tasks").update({ position: update.position }).eq("id", update.id)
      }
    } catch (error) {
      console.error("Failed to reorder tasks:", error)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/auth/login")
    router.refresh()
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return task.status === "active"
    if (filter === "completed") return task.status === "completed"
    return true
  })

  const stats = {
    total: tasks.length,
    active: tasks.filter((t) => t.status === "active").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CheckSquare className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Task-Pro</h1>
              <p className="text-sm text-muted-foreground">{userEmail}</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* Due Date Alerts */}
        <DueDateAlerts tasks={tasks} />

        {/* Stats */}
        <div className="mb-8 grid grid-cols-3 gap-4">
          <div className="rounded-lg border bg-card p-4 text-center">
            <div className="text-2xl font-bold">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total Tasks</div>
          </div>
          <div className="rounded-lg border bg-card p-4 text-center">
            <div className="text-2xl font-bold">{stats.active}</div>
            <div className="text-sm text-muted-foreground">Active</div>
          </div>
          <div className="rounded-lg border bg-card p-4 text-center">
            <div className="text-2xl font-bold">{stats.completed}</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </div>
        </div>

        {/* Task Form */}
        <div className="mb-8">
          <TaskForm onSubmit={addTask} />
        </div>

        {/* Filters */}
        <div className="mb-6">
          <TaskFilters currentFilter={filter} onFilterChange={setFilter} />
        </div>

        {/* Task List */}
        {isLoading ? (
          <div className="rounded-lg border bg-card p-12 text-center">
            <div className="text-muted-foreground">Loading tasks...</div>
          </div>
        ) : (
          <TaskList tasks={filteredTasks} onUpdate={updateTask} onDelete={deleteTask} onReorder={reorderTasks} />
        )}
      </div>
    </main>
  )
}
