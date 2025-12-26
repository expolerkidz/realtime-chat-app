import type { Server as NetServer } from "http"
import type { NextApiRequest } from "next"
import { Server as ServerIO } from "socket.io"
import type { NextApiResponseServerIO } from "@/types/socket"

export const config = {
  api: {
    bodyParser: false,
  },
}

const ioHandler = (req: NextApiRequest, res: NextApiResponseServerIO) => {
  if (!res.socket.server.io) {
    const path = "/api/socket/io"
    const httpServer: NetServer = res.socket.server as any
    const io = new ServerIO(httpServer, {
      path: path,
      addTrailingSlash: false,
    })

    io.on("connection", (socket) => {
      console.log("User connected:", socket.id)

      socket.on("join-room", (username: string) => {
        socket.data.username = username
        socket.broadcast.emit("user-joined", username)
      })

      socket.on("send-message", (data) => {
        io.emit("receive-message", {
          id: Date.now(),
          message: data.message,
          username: data.username,
          timestamp: new Date().toISOString(),
        })
      })

      socket.on("disconnect", () => {
        if (socket.data.username) {
          socket.broadcast.emit("user-left", socket.data.username)
        }
        console.log("User disconnected:", socket.id)
      })
    })

    res.socket.server.io = io
  }
  res.end()
}

export default ioHandler
