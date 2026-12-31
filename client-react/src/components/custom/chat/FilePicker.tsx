import { useRef, useState } from "react"
import { FileText, Paperclip, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function FilePicker() {
  const [file, setFile] = useState<File | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  function removeFile() {
    setFile(null)
    if (inputRef.current) inputRef.current.value = ""
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <input
        accept="image/*,.pdf,.txt,.csv,.xlsx,.doc,.docx"
        className="hidden"
        onChange={(event) => setFile(event.target.files?.[0] ?? null)}
        ref={inputRef}
        type="file"
      />
      <Button
        aria-label="Choose a file"
        onClick={() => inputRef.current?.click()}
        size="icon"
        type="button"
        variant="ghost"
      >
        <Paperclip aria-hidden="true" />
      </Button>

      {/*area- prefix properties are all about screen reading   for exampl aria-label = "Close button" tell the screen reader waht this element does */}


      {file && (
        <div
          aria-live="polite"
          className="flex min-w-0 max-w-full items-center gap-2 rounded-lg border bg-muted/50 py-1 pl-2 pr-1"
        >
          <FileText
            aria-hidden="true" //aria-hidden is used to hide element from screen readers softwares
            className="size-4 shrink-0 text-muted-foreground"
          />
          <span className="max-w-48 truncate text-xs" title={file.name}>
            {file.name}
          </span>
          <Button
            aria-label={`Remove ${file.name}`}
            onClick={removeFile}
            size="icon-xs"
            type="button"
            variant="ghost"
          >
            <X aria-hidden="true" />
          </Button>
          <span className="sr-only">File selected. Upload is not connected yet.</span>
        </div>
      )}
    </div>
  )
}
