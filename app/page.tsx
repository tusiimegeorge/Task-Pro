import { Button } from "@/components/ui/button"
import { CheckSquare } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  // Users will be redirected from dashboard if not logged in via middleware

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <CheckSquare className="h-16 w-16 text-primary" />
            <h1 className="text-5xl font-bold tracking-tight">Task-Pro</h1>
          </div>
          <p className="mb-8 text-xl text-muted-foreground text-balance">
            Professional task management with deadlines and alerts
          </p>
          <p className="mb-12 text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Stay organized with drag-and-drop task ordering, deadline tracking, and smart notifications. Never miss an
            important task again.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/sign-up">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link href="/auth/login">
              <Button size="lg" variant="outline">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
