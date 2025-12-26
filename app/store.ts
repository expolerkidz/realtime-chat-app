import { configureStore } from "@reduxjs/toolkit"
import messageReducer from "./features/message/messageSlice"
import chatReducer from "./features/message/chatSlice"
import usersReducer from "./features/message/usersSlice"

export const store = configureStore({
  reducer: {
    messages: messageReducer,
    chat: chatReducer,
    users: usersReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch