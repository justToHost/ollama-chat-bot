import { useRef, useState } from "react"
import EmptyChatState from "@/components/custom/chat/EmptyChatState"
import MessageComposer from "@/components/custom/chat/MessageComposer"
import MessageList from "@/components/custom/chat/MessageList"
import type { ChatMessage } from "@/components/custom/chat/chat-types"

export default function ChatPage() {
  const [draft, setDraft] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const nextMessageId = useRef(0)

  function sendMessage() {
    const content = draft.trim()
    if (!content) return

    setMessages((currentMessages) => [
      ...currentMessages,
      { id: nextMessageId.current++, content },
    ])
    setDraft("")
  }

  return (
    <section className="flex min-h-0 flex-1 flex-col">
      <div className="container flex min-h-0 w-full flex-1 flex-col">
        <div aria-live="polite" className="min-h-0 flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <EmptyChatState onSuggestionSelect={setDraft} />
          ) : (
            <MessageList messages={messages} />
          )}
        </div>

        <MessageComposer
          onChange={setDraft}
          onSend={sendMessage}
          value={draft}
        />
      </div>
    </section>
  )
}
