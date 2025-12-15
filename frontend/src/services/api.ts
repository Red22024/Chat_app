import axios from 'axios'
import { Message, MessagesResponse } from '../types'

const API_BASE_URL = import.meta.env.PROD 
  ? 'https://your-backend-url.com/api'  // Замените на ваш деплойный URL
  : '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Интерцептор для обработки ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response || error.message)
    return Promise.reject(error)
  }
)

export const fetchMessages = async (limit: number = 100): Promise<MessagesResponse> => {
  try {
    const response = await api.get<MessagesResponse>('/messages', {
      params: { limit }
    })
    return response.data
  } catch (error) {
    console.error('Error fetching messages:', error)
    throw error
  }
}

export const sendMessage = async (text: string, sender: 'user' | 'interlocutor'): Promise<Message> => {
  try {
    const response = await api.post<Message>('/messages', {
      text,
      sender
    })
    return response.data
  } catch (error) {
    console.error('Error sending message:', error)
    throw error
  }
}

export const healthCheck = async (): Promise<{ status: string; timestamp: string }> => {
  try {
    const response = await api.get('/health')
    return response.data
  } catch (error) {
    console.error('Health check failed:', error)
    throw error
  }
}

export default api