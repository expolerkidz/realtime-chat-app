"use client"

import { useState, useEffect, useRef, useCallback } from "react"

export interface Message {
  id: number
  message: string
  username: string
  timestamp: string
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [onlineUsers, setOnlineUsers] = useState<string[]>([])
  const [isConnected, setIsConnected] = useState(false)
  const [currentUsername, setCurrentUsername] = useState("")

  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const lastMessageIdRef = useRef<number>(0)
  const isActiveRef = useRef(true)

  // Polling function để lấy tin nhắn mới
  const pollMessages = useCallback(async () => {
    if (!currentUsername || !isActiveRef.current) return

    try {
      const url = `/api/chat?since=${lastMessageIdRef.current}&username=${encodeURIComponent(currentUsername)}`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const data = await response.json()

      if (data.messages && data.messages.length > 0) {
        setMessages((prev) => {
          const newMessages = [...prev]

          data.messages.forEach((msg: Message) => {
            // Tránh duplicate
            if (!newMessages.some((existing) => existing.id === msg.id)) {
              newMessages.push(msg)
              lastMessageIdRef.current = Math.max(lastMessageIdRef.current, msg.id)
            }
          })

          return newMessages
        })
      }

      if (data.onlineUsers) {
        setOnlineUsers(data.onlineUsers)
      }

      setIsConnected(true)
    } catch (error) {
      console.error("Polling error:", error)
      setIsConnected(false)
    }
  }, [currentUsername])

  // Bắt đầu polling
  const startPolling = useCallback(() => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current)
    }

    // Poll mỗi 1 giây
    pollingIntervalRef.current = setInterval(pollMessages, 1000)

    // Poll ngay lập tức
    pollMessages()
  }, [pollMessages])

  // Dừng polling
  const stopPolling = useCallback(() => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current)
      pollingIntervalRef.current = null
    }
    setIsConnected(false)
  }, [])

  // Kết nối tới chat
  const connectToChat = useCallback(
    async (username: string) => {
      setCurrentUsername(username)
      isActiveRef.current = true

      try {
        // Gửi thông báo join
        await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, type: "join" }),
        })

        // Lấy tất cả tin nhắn hiện tại
        const response = await fetch(`/api/chat?username=${encodeURIComponent(username)}`)
        const data = await response.json()

        if (data.messages) {
          setMessages(data.messages)
          if (data.messages.length > 0) {
            lastMessageIdRef.current = Math.max(...data.messages.map((m: Message) => m.id))
          }
        }

        if (data.onlineUsers) {
          setOnlineUsers(data.onlineUsers)
        }

        // Bắt đầu polling
        startPolling()
	setIsConnected(true)
        console.log("✅ Đã kết nối tới chat")
      } catch (error) {
        console.error("❌ Lỗi kết nối:", error)
        setIsConnected(false)
      }
    },
    [startPolling],
  )

  // Gửi tin nhắn
  const sendMessage = useCallback(
    async (message: string, username: string) => {
      if (!message.trim()) return

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: message.trim(), username }),
        })

        if (!response.ok) {
          throw new Error("Failed to send message")
        }

        // Poll ngay để lấy tin nhắn mới
        setTimeout(pollMessages, 100)
      } catch (error) {
        console.error("Error sending message:", error)
      }
    },
    [pollMessages],
  )

  // Ngắt kết nối
  const disconnect = useCallback(async () => {
    isActiveRef.current = false
    stopPolling()

    if (currentUsername) {
      try {
        await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: currentUsername, type: "leave" }),
        })
      } catch (error) {
        console.error("Error leaving chat:", error)
      }
    }

    setCurrentUsername("")
  }, [currentUsername, stopPolling])

  // Cleanup khi component unmount
  useEffect(() => {
    return () => {
      isActiveRef.current = false
      stopPolling()
    }
  }, [stopPolling])

  // Cleanup khi tab/window đóng
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (currentUsername) {
        navigator.sendBeacon(
          "/api/chat",
          JSON.stringify({
            username: currentUsername,
            type: "leave",
          }),
        )
      }
    }

    window.addEventListener("beforeunload", handleBeforeUnload)
    return () => window.removeEventListener("beforeunload", handleBeforeUnload)
  }, [currentUsername])

  return {
    messages,
    onlineUsers,
    isConnected,
    connectToChat,
    sendMessage,
    disconnect,
  }
}
