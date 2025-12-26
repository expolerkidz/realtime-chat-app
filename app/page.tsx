import type React from "react"
import { useEffect, useRef } from "react"
import { useChat } from "@/hooks/useChat"
import { Message } from "@/components/message"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Send, Users, Wifi, WifiOff } from "lucide-react"
import { useSelector, useDispatch } from "react-redux"
import { RootState } from "./store"
import {
  setUsername,
  setCurrentMessage,
  setHasJoined,
} from "./features/message/chatSlice"

export default function ChatApp() {
  const dispatch = useDispatch()
  const username = useSelector((state: RootState) => state.chat.username)
  const currentMessage = useSelector((state: RootState) => state.chat.currentMessage)
  const hasJoined = useSelector((state: RootState) => state.chat.hasJoined)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { messages, onlineUsers, isConnected, connectToChat, sendMessage, disconnect } = useChat()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleJoinChat = async (e: React.FormEvent) => {
    e.preventDefault()
    if (username.trim()) {
      await connectToChat(username.trim())
      dispatch(setHasJoined(true))
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (currentMessage.trim()) {
      await sendMessage(currentMessage, username)
      dispatch(setCurrentMessage(""))
    }
  }

  const handleLeaveChat = async () => {
    await disconnect()
    dispatch(setHasJoined(false))
    dispatch(setUsername(""))
  }

  if (!hasJoined) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-800">Tham gia Chat Room</CardTitle>
            <p className="text-gray-600">Nhập tên của bạn để bắt đầu chat</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleJoinChat} className="space-y-4">
              <Input
                type="text"
                placeholder="Nhập tên của bạn..."
                value={username}
                onChange={(e) => dispatch(setUsername(e.target.value))}
                className="text-center"
                maxLength={20}
                required
              />
              <Button type="submit" className="w-full" disabled={!username.trim()}>
                Tham gia Chat
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto h-screen flex flex-col">
        {/* Header */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-bold text-gray-800">Chat Room</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant={isConnected ? "default" : "destructive"} className="flex items-center gap-1">
                  {isConnected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                  {isConnected ? "Online" : "Offline"}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{onlineUsers.length} người</span>
                </div>
                <Button variant="outline" size="sm" onClick={handleLeaveChat}>
                  Rời khỏi
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Chào mừng <span className="font-medium">{username}</span>!
              </p>
              <p className="text-xs text-gray-500">{messages.length} tin nhắn</p>
            </div>
          </CardHeader>
        </Card>

        {/* Messages Area */}
        <Card className="flex-1 flex flex-col">
          <CardContent className="flex-1 flex flex-col p-0">
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {messages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <p>Chưa có tin nhắn nào.</p>
                    <p className="text-sm mt-1">Hãy bắt đầu cuộc trò chuyện!</p>
                  </div>
                </div>
              ) : (
                messages.map((message) => (
                  <Message key={message.id} message={message} isOwn={message.username === username} />
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="border-t p-4">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <Input
                  type="text"
                  placeholder={isConnected ? "Nhập tin nhắn..." : "Đang kết nối..."}
                  value={currentMessage}
                  onChange={(e) => dispatch(setCurrentMessage(e.target.value))}
                  className="flex-1"
                  disabled={!isConnected}
                />
                <Button type="submit" disabled={!currentMessage.trim() || !isConnected} size="icon">
                  <Send className="w-4 h-4" />
                </Button>
              </form>
              <div className="flex items-center justify-between mt-2">
                <div className="text-xs text-gray-500">
                  {isConnected ? "✅ Đã kết nối" : "🔄 Đang thử kết nối lại..."}
                </div>
                {onlineUsers.length > 0 && (
                  <div className="text-xs text-gray-500">
                    Online: {onlineUsers.slice(0, 3).join(", ")}
                    {onlineUsers.length > 3 && ` +${onlineUsers.length - 3}`}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
