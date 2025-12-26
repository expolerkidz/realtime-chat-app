import type { NextRequest } from "next/server"

// Lưu trữ messages trong memory
let messages: Array<{
  id: number
  message: string
  username: string
  timestamp: string
}> = []

// Lưu trữ users online
const onlineUsers: Set<string> = new Set()

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const since = searchParams.get("since")
  const username = searchParams.get("username")

  // Thêm user vào danh sách online
  if (username) {
    onlineUsers.add(username)
  }

  // Nếu có tham số 'since', chỉ trả về tin nhắn mới
  let filteredMessages = messages
  if (since) {
    const sinceTime = Number.parseInt(since)
    filteredMessages = messages.filter((msg) => msg.id > sinceTime)
  }

  return Response.json({
    messages: filteredMessages,
    onlineUsers: Array.from(onlineUsers),
    timestamp: Date.now(),
  })
}

export async function POST(request: NextRequest) {
  try {
    const { message, username, type } = await request.json()

    if (type === "join") {
      // User tham gia
      onlineUsers.add(username)
      const joinMessage = {
        id: Date.now(),
        message: `${username} đã tham gia phòng chat`,
        username: "System",
        timestamp: new Date().toISOString(),
      }
      messages.push(joinMessage)

      return Response.json({ success: true, message: joinMessage })
    }

    if (type === "leave") {
      // User rời khỏi
      onlineUsers.delete(username)
      const leaveMessage = {
        id: Date.now(),
        message: `${username} đã rời khỏi phòng chat`,
        username: "System",
        timestamp: new Date().toISOString(),
      }
      messages.push(leaveMessage)

      return Response.json({ success: true, message: leaveMessage })
    }

    if (!message || !username) {
      return Response.json({ error: "Message and username required" }, { status: 400 })
    }

    // Thêm user vào online
    onlineUsers.add(username)

    const newMessage = {
      id: Date.now(),
      message: message.trim(),
      username,
      timestamp: new Date().toISOString(),
    }

    // Lưu tin nhắn
    messages.push(newMessage)

    // Giới hạn số tin nhắn (tránh memory leak)
    if (messages.length > 100) {
      messages = messages.slice(-50) // Giữ lại 50 tin nhắn gần nhất
    }

    return Response.json({ success: true, message: newMessage })
  } catch (error) {
    console.error("Error in chat API:", error)
    return Response.json({ error: "Internal server error" }, { status: 500 })
  }
}
