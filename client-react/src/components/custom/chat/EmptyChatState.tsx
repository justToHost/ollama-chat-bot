import { BookOpenText, CircleHelp, Wrench } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const suggestions = [
  {
    title: "Understand a TPMS alert",
    description: "Learn what a dashboard warning could mean.",
    icon: CircleHelp,
    prompt: "What does a TPMS warning light mean?",
  },
  {
    title: "Tire pressure basics",
    description: "Get help checking and maintaining tire pressure.",
    icon: BookOpenText,
    prompt: "How do I check my tire pressure?",
  },
  {
    title: "Troubleshoot a sensor",
    description: "Explore common sensor and system issues.",
    icon: Wrench,
    prompt: "Help me troubleshoot a TPMS sensor.",
  },
]

type EmptyChatStateProps = {
  onSuggestionSelect: (prompt: string) => void
}

export default function EmptyChatState({
  onSuggestionSelect,
}: EmptyChatStateProps) {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col justify-center gap-8 py-10">
      <div className="space-y-3 text-center">
        <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
          <span className="text-lg font-semibold" aria-hidden="true">T</span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          How can I help you today?
        </h1>
        <p className="mx-auto max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
          Ask a question about your tire pressure monitoring system, or choose
          a topic to get started.
        </p>
      </div>

      <Card className="mx-auto w-full max-w-2xl shadow-sm">
        <CardHeader>
          <CardTitle>Get started</CardTitle>
          <CardDescription>
            Choose a topic or write your own question below.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-3">
          {suggestions.map(({ title, description, icon: Icon, prompt }) => (
            <button
              className="flex min-h-28 flex-col items-start gap-2 rounded-lg border bg-background p-3 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              key={title}
              onClick={() => onSuggestionSelect(prompt)}
              type="button"
            >
              <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
              <span className="text-sm font-medium">{title}</span>
              <span className="text-xs leading-5 text-muted-foreground">
                {description}
              </span>
            </button>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
