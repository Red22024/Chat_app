import React, { useRef } from 'react'
import Message from './Message'
import { Message as MessageType } from '../types'

interface ChatContainerProps {
  messages: MessageType[]
}

const ChatContainer: React.FC<ChatContainerProps> = ({ messages }) => {
  const containerRef = useRef<HTMLDivElement>(null)

  // Функция для группировки сообщений по времени
  const renderMessages = () => {
    return messages.map((message, index) => {
      const showTime = index === 0 || 
        messages[index - 1].sender !== message.sender ||
        shouldShowTime(messages[index - 1].time, message.time)

      return (
        <Message
          key={message.id}
          message={message}
          showTime={showTime}
        />
      )
    })
  }

  const shouldShowTime = (prevTime: string, currentTime: string): boolean => {
    // Простая логика - показывать время если разница больше 5 минут
    // В реальном приложении нужно парсить время
    return prevTime !== currentTime
  }

  if (messages.length === 0) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="text-center">
          <div className="text-6xl mb-4 opacity-20">💬</div>
          <h3 className="text-telegram-text font-medium mb-2">Нет сообщений</h3>
          <p className="text-telegram-time">Начните общение, отправив первое сообщение</p>
        </div>
      </div>
    )
  }

  return (
    <div 
      ref={containerRef}
      className="h-full overflow-y-auto p-4 pb-24 scroll-smooth"
    >
      <div className="max-w-4xl mx-auto space-y-1">
        {renderMessages()}
      </div>
    </div>
  )
}

export default ChatContainer