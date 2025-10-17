"use client"

import { AlertCircle, Clock } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { Task } from "@/types/task"

interface DueDateAlertsProps {
  tasks: Task[]
}

export function DueDateAlerts({ tasks }: DueDateAlertsProps) {
  const now = new Date()
  const oneDayFromNow = new Date(now.getTime() + 24 * 60 * 60 * 1000)

  const overdueTasks = tasks.filter(
    (task) => task.deadline && task.status === "active" && new Date(task.deadline) < now,
  )

  const dueSoonTasks = tasks.filter(
    (task) =>
      task.deadline &&
      task.status === "active" &&
      new Date(task.deadline) > now &&
      new Date(task.deadline) < oneDayFromNow,
  )

  if (overdueTasks.length === 0 && dueSoonTasks.length === 0) {
    return null
  }

  return (
    <div className="mb-8 space-y-4">
      {overdueTasks.length > 0 && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Overdue Tasks</AlertTitle>
          <AlertDescription>
            You have {overdueTasks.length} overdue {overdueTasks.length === 1 ? "task" : "tasks"}:
            <ul className="mt-2 list-disc list-inside space-y-1">
              {overdueTasks.map((task) => (
                <li key={task.id} className="text-sm">
                  {task.title} - was due {new Date(task.deadline!).toLocaleString()}
                </li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {dueSoonTasks.length > 0 && (
        <Alert className="border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20">
          <Clock className="h-4 w-4 text-yellow-600" />
          <AlertTitle className="text-yellow-900 dark:text-yellow-100">Due Soon</AlertTitle>
          <AlertDescription className="text-yellow-800 dark:text-yellow-200">
            {dueSoonTasks.length} {dueSoonTasks.length === 1 ? "task is" : "tasks are"} due within 24 hours:
            <ul className="mt-2 list-disc list-inside space-y-1">
              {dueSoonTasks.map((task) => (
                <li key={task.id} className="text-sm">
                  {task.title} - due {new Date(task.deadline!).toLocaleString()}
                </li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}
