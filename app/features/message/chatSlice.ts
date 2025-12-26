import { createSlice, PayloadAction } from "@reduxjs/toolkit"

interface ChatState {
  username: string
  currentMessage: string
  hasJoined: boolean
  isConnected: boolean
  onlineUsers: string[]
}

const initialState: ChatState = {
  username: "",
  currentMessage: "",
  hasJoined: false,
  isConnected: false,
  onlineUsers: [],
}

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setUsername: (state, action: PayloadAction<string>) => {
      state.username = action.payload
    },
    setCurrentMessage: (state, action: PayloadAction<string>) => {
      state.currentMessage = action.payload
    },
    setHasJoined: (state, action: PayloadAction<boolean>) => {
      state.hasJoined = action.payload
    },
    setIsConnected: (state, action: PayloadAction<boolean>) => {
      state.isConnected = action.payload
    },
    setOnlineUsers: (state, action: PayloadAction<string[]>) => {
      state.onlineUsers = action.payload
    },
    clearChat: (state) => {
      state.username = ""
      state.currentMessage = ""
      state.hasJoined = false
      state.isConnected = false
      state.onlineUsers = []
    },
  },
})

export const {
  setUsername,
  setCurrentMessage,
  setHasJoined,
  setIsConnected,
  setOnlineUsers,
  clearChat,
} = chatSlice.actions

export default chatSlice.reducer