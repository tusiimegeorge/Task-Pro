"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { GripVertical, Pencil, Trash2, Check, X, Calendar, AlertCircle } from "lucide-react"
import type { Task } from "@/types/task"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

interface TaskItemProps {
  task: Task
  onUpdate: (id: string, updates: Partial<Task>) => void
  onDelete: (id: string) => void
}

export function TaskItem({ task, onUpdate, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description || "")
  const [editDeadline, setEditDeadline] = useState(
    task.deadline ? new Date(task.deadline).toISOString().slice(0, 16) : "",
  )

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
        deadline: editDeadline || undefined,
      })
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditTitle(task.title)
    setEditDescription(task.description || "")
    setEditDeadline(task.deadline ? new Date(task.deadline).toISOString().slice(0, 16) : "")
    setIsEditing(false)
  }

  const toggleStatus = () => {
    onUpdate(task.id, {
      status: task.status === "completed" ? "active" : "completed",
    })
  }

  const isOverdue = task.deadline && task.status === "active" && new Date(task.deadline) < new Date()
  const isDueSoon =
    task.deadline &&
    task.status === "active" &&
    new Date(task.deadline) > new Date() &&
    new Date(task.deadline).getTime() - new Date().getTime() < 24 * 60 * 60 * 1000

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group rounded-lg border bg-card transition-colors hover:bg-accent/50 ${
        isOverdue ? "border-destructive" : isDueSoon ? "border-yellow-500" : ""
      }`}
    >
      <div className="flex items-start gap-3 p-4">
        {/* Drag Handle */}
        <button
          className="mt-1 cursor-grab touch-none text-muted-foreground opacity-0 transition-opacity hover:text-foreground group-hover:opacity-100 active:cursor-grabbing"
          {...attributes}
          {...listeners}
          title="Drag to reorder tasks"
        >
          <GripVertical className="h-5 w-5" />
          <span className="sr-only">Drag to reorder</span>
        </button>

        {/* Checkbox */}
        <div className="mt-1">
          <Checkbox checked={task.status === "completed"} onCheckedChange={toggleStatus} />
        </div>

        {/* Content */}
        <div className="flex-1 space-y-2">
          {isEditing ? (
            <>
              <Input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="font-medium" />
              <Textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Add a description..."
                rows={2}
              />
              <div className="space-y-2">
                <label htmlFor={`deadline-${task.id}`} className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Deadline
                </label>
                <Input
                  id={`deadline-${task.id}`}
                  type="datetime-local"
                  value={editDeadline}
                  onChange={(e) => setEditDeadline(e.target.value)}
                />
              </div>
            </>
          ) : (
            <>
              <h3
                className={`font-medium leading-relaxed ${
                  task.status === "completed" ? "text-muted-foreground line-through" : "text-foreground"
                }`}
              >
                {task.title}
              </h3>
              {task.description && <p className="text-sm text-muted-foreground leading-relaxed">{task.description}</p>}
              {task.deadline && (
                <div
                  className={`flex items-center gap-2 text-sm ${
                    isOverdue
                      ? "text-destructive font-medium"
                      : isDueSoon
                        ? "text-yellow-600 font-medium"
                        : "text-muted-foreground"
                  }`}
                >
                  {isOverdue && <AlertCircle className="h-4 w-4" />}
                  <Calendar className="h-4 w-4" />
                  <span>
                    {isOverdue ? "Overdue: " : isDueSoon ? "Due soon: " : "Due: "}
                    {new Date(task.deadline).toLocaleString()}
                  </span>
                </div>
              )}
              <div className="text-xs text-muted-foreground">
                Created {new Date(task.createdAt).toLocaleDateString()}
              </div>
            </>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-1">
          {isEditing ? (
            <>
              <Button size="icon" variant="ghost" onClick={handleSave} className="h-8 w-8">
                <Check className="h-4 w-4" />
                <span className="sr-only">Save</span>
              </Button>
              <Button size="icon" variant="ghost" onClick={handleCancel} className="h-8 w-8">
                <X className="h-4 w-4" />
                <span className="sr-only">Cancel</span>
              </Button>
            </>
          ) : (
            <>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setIsEditing(true)}
                className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
              >
                <Pencil className="h-4 w-4" />
                <span className="sr-only">Edit task</span>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onDelete(task.id)}
                className="h-8 w-8 text-destructive opacity-0 transition-opacity hover:bg-destructive/10 group-hover:opacity-100"
              >
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Delete task</span>
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
