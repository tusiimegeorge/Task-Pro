export type TaskStatus = "active" | "completed"

export interface Task {
  id: string
  user_id: string
  title: string
  description?: string
  status: TaskStatus
  deadline?: string
  position: number
  createdAt: string
  updatedAt: string
}
