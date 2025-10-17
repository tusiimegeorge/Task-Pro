"use client"

import { Button } from "@/components/ui/button"

interface TaskFiltersProps {
  currentFilter: "all" | "active" | "completed"
  onFilterChange: (filter: "all" | "active" | "completed") => void
}

export function TaskFilters({ currentFilter, onFilterChange }: TaskFiltersProps) {
  return (
    <div className="flex gap-2">
      <Button variant={currentFilter === "all" ? "default" : "outline"} onClick={() => onFilterChange("all")} size="sm">
        All
      </Button>
      <Button
        variant={currentFilter === "active" ? "default" : "outline"}
        onClick={() => onFilterChange("active")}
        size="sm"
      >
        Active
      </Button>
      <Button
        variant={currentFilter === "completed" ? "default" : "outline"}
        onClick={() => onFilterChange("completed")}
        size="sm"
      >
        Completed
      </Button>
    </div>
  )
}
