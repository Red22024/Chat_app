export interface Message {
  id: string
  text: string
  sender: 'user' | 'interlocutor'
  timestamp: string
  time: string
}

export interface MessagesResponse {
  messages: Message[]
  count: number
}

export interface ApiError {
  message: string
  detail?: string
}

export interface User {
  id: string
  name: string
  avatar?: string
}