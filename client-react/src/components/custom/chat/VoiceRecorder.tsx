import { useState } from "react"
import { Mic, Square } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function VoiceRecorder() {
  const [isRecordingPreview, setIsRecordingPreview] = useState(false)

  return (
    <div className="flex items-center gap-2">
      <Button
        aria-label={isRecordingPreview ? "Stop recording preview" : "Start recording preview"}
        aria-pressed={isRecordingPreview}
        onClick={() => setIsRecordingPreview((recording) => !recording)}
        size="icon"
        type="button"
        variant={isRecordingPreview ? "destructive" : "ghost"}
      >
        {isRecordingPreview ? (
          <Square aria-hidden="true" />
        ) : (
          <Mic aria-hidden="true" />
        )}
      </Button>
      {isRecordingPreview && (
        <span aria-live="polite" className="text-xs text-muted-foreground">
          Recording preview — microphone capture is not connected.
        </span>
      )}
    </div>
  )
}
