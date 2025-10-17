"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Calendar } from "lucide-react"

interface TaskFormProps {
  onSubmit: (title: string, description: string, deadline?: string) => void
}

export function TaskForm({ onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [deadline, setDeadline] = useState("")
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim()) {
      onSubmit(title.trim(), description.trim(), deadline || undefined)
      setTitle("")
      setDescription("")
      setDeadline("")
      setIsExpanded(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border bg-card p-6">
      <div className="space-y-4">
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            className="flex-1"
          />
          <Button type="submit" size="icon" disabled={!title.trim()}>
            <Plus className="h-4 w-4" />
            <span className="sr-only">Add task</span>
          </Button>
        </div>

        {isExpanded && (
          <div className="space-y-4">
            <Textarea
              placeholder="Add a description (optional)..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
            <div className="space-y-2">
              <label htmlFor="deadline" className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Deadline (optional)
              </label>
              <Input
                id="deadline"
                type="datetime-local"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsExpanded(false)
                  setDescription("")
                  setDeadline("")
                }}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={!title.trim()}>
                Add Task
              </Button>
            </div>
          </div>
        )}
      </div>
    </form>
  )
}
