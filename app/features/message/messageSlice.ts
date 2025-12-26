import { createSlice, PayloadAction } from "@reduxjs/toolkit"

export interface Message {
  username: string
  message: string
  timestamp: string
}

interface MessagesState {
  messages: Message[]
}

const initialState: MessagesState = {
  messages: [],
}

const messageSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload)
    },
    setMessages: (state, action: PayloadAction<Message[]>) => {
      state.messages = action.payload
    },
    clearMessages: (state) => {
      state.messages = []
    },
  },
})

export const { addMessage, setMessages, clearMessages } = messageSlice.actions
export default messageSlice.reducer