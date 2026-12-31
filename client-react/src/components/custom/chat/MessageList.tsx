import type { ChatMessage } from "@/components/custom/chat/chat-types"

type MessageListProps = {
  messages: ChatMessage[]
}

export default function MessageList({ messages }: MessageListProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 py-8">
      {messages.map((message) => (
        <div className="flex justify-end" key={message.id}>
          <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-primary px-4 py-3 text-sm text-primary-foreground">
            {message.content}
          </p>
        </div>
      ))}
    </div>
  )
}
