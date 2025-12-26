import type { Message as MessageType } from "@/hooks/useChat"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface MessageProps {
  message: MessageType
  isOwn: boolean
}

export function Message({ message, isOwn }: MessageProps) {
  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (message.username === "System") {
    return (
      <div className="flex justify-center my-2">
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{message.message}</span>
      </div>
    )
  }

  return (
    <div className={`flex gap-3 mb-4 ${isOwn ? "flex-row-reverse" : "flex-row"}`}>
      <Avatar className="w-8 h-8">
        <AvatarFallback className="text-xs">{message.username.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      <div className={`flex flex-col ${isOwn ? "items-end" : "items-start"}`}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-gray-700">{message.username}</span>
          <span className="text-xs text-gray-500">{formatTime(message.timestamp)}</span>
        </div>
        <div
          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg break-words ${
            isOwn ? "bg-blue-500 text-white rounded-br-none" : "bg-gray-200 text-gray-800 rounded-bl-none"
          }`}
        >
          {message.message}
        </div>
      </div>
    </div>
  )
}
