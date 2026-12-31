import { useRef, type SubmitEvent, type KeyboardEvent } from "react"
import { ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import FilePicker from "@/components/custom/chat/FilePicker"
import VoiceRecorder from "@/components/custom/chat/VoiceRecorder"

type MessageComposerProps = {
  value: string
  onChange: (value: string) => void
  onSend: () => void
}

export default function MessageComposer({
  value,
  onChange,
  onSend,
}: MessageComposerProps) {
  const formRef = useRef<HTMLFormElement>(null)

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    onSend()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      formRef.current?.requestSubmit()
    }
  }

  return (
    <form
      className="sticky bottom-0 mx-auto w-full max-w-3xl bg-background pb-5 pt-3"
      onSubmit={handleSubmit}
      ref={formRef}
    >
      <div className="rounded-2xl border bg-card p-3 shadow-sm focus-within:ring-2 focus-within:ring-ring/40">
        <div className="flex flex-wrap items-center gap-1">
          <FilePicker />
          <VoiceRecorder />
        </div>
        <Textarea
          aria-label="Message"
          className="min-h-12 max-h-48 resize-none border-0 px-1 py-2 shadow-none focus-visible:ring-0"
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything about TPMS..."
          rows={1}
          value={value}
        />
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-muted-foreground">
            Enter to send · Shift+Enter for a new line
          </p>
          <Button
            aria-label="Send message"
            disabled={!value.trim()}
            size="icon"
            type="submit"
          >
            <ArrowUp aria-hidden="true" />
          </Button>
        </div>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        Messages stay in this page for now; no response is generated yet.
      </p>
    </form>
  )
}
