import { useState, useEffect, useRef } from 'react'
import ChatContainer from './components/ChatContainer'
import Header from './components/Header'
import MessageInput from './components/MessageInput'
import { Message } from './types'
import { fetchMessages, sendMessage } from './services/api'

function App() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Загрузка сообщений при монтировании
  useEffect(() => {
    loadMessages()
  }, [])

  // Скролл к последнему сообщению
  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const loadMessages = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const data = await fetchMessages()
      setMessages(data.messages)
    } catch (err) {
      setError('Не удалось загрузить сообщения. Проверьте подключение к серверу.')
      console.error('Error loading messages:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return

    try {
      const newMessage = await sendMessage(text, 'user')
      setMessages(prev => [...prev, newMessage])
    } 
    catch (err) {
      setError('Не удалось отправить сообщение')
      console.error('Error sending message:', err)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleRetry = () => {
    loadMessages()
  }

  return (
    <div className="flex flex-col h-screen bg-telegram-bg font-sans">
      <Header onRefresh={loadMessages} />
      
      <main className="flex-1 overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-telegram-send mx-auto"></div>
              <p className="mt-4 text-telegram-time">Загрузка сообщений...</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center p-8 max-w-md">
              <div className="text-red-500 text-5xl mb-4">⚠️</div>
              <p className="text-telegram-text mb-4">{error}</p>
              <button
                onClick={handleRetry}
                className="px-6 py-2 bg-telegram-send text-white rounded-full hover:bg-opacity-90 transition-colors"
              >
                Попробовать снова
              </button>
            </div>
          </div>
        ) : (
          <>
            <ChatContainer messages={messages} />
            <div ref={messagesEndRef} />
          </>
        )}
      </main>

      <MessageInput onSendMessage={handleSendMessage} disabled={isLoading || !!error} />
    </div>
  )
}

export default App