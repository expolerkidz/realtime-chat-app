import { createSlice, PayloadAction } from "@reduxjs/toolkit"

interface UsersState {
  onlineUsers: string[]
}

const initialState: UsersState = {
  onlineUsers: [],
}

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setOnlineUsers: (state, action: PayloadAction<string[]>) => {
      state.onlineUsers = action.payload
    },
    addOnlineUser: (state, action: PayloadAction<string>) => {
      if (!state.onlineUsers.includes(action.payload)) {
        state.onlineUsers.push(action.payload)
      }
    },
    removeOnlineUser: (state, action: PayloadAction<string>) => {
      state.onlineUsers = state.onlineUsers.filter(user => user !== action.payload)
    },
    clearOnlineUsers: (state) => {
      state.onlineUsers = []
    },
  },
})

export const { setOnlineUsers, addOnlineUser, removeOnlineUser, clearOnlineUsers } = usersSlice.actions
export default usersSlice.reducer