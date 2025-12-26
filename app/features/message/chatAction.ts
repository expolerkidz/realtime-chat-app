export const SET_USERNAME = "chat/SET_USERNAME"
export const SET_CURRENT_MESSAGE = "chat/SET_CURRENT_MESSAGE"
export const SET_HAS_JOINED = "chat/SET_HAS_JOINED"
export const SET_IS_CONNECTED = "chat/SET_IS_CONNECTED"
export const SET_ONLINE_USERS = "chat/SET_ONLINE_USERS"
export const CLEAR_CHAT = "chat/CLEAR_CHAT"

export const setUsername = (username: string) => ({
  type: SET_USERNAME,
  payload: username,
})

export const setCurrentMessage = (message: string) => ({
  type: SET_CURRENT_MESSAGE,
  payload: message,
})

export const setHasJoined = (hasJoined: boolean) => ({
  type: SET_HAS_JOINED,
  payload: hasJoined,
})

export const setIsConnected = (isConnected: boolean) => ({
  type: SET_IS_CONNECTED,
  payload: isConnected,
})

export const setOnlineUsers = (users: string[]) => ({
  type: SET_ONLINE_USERS,
  payload: users,
})

export const clearChat = () => ({
  type: CLEAR_CHAT,
})