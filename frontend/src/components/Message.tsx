import React from 'react'
import { Message as MessageType } from '../types'

interface MessageProps {
  message: MessageType
  showTime: boolean
}

const Message: React.FC<MessageProps> = ({ message, showTime }) => {
  const isUser = message.sender === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[70%] ${isUser ? 'ml-12' : 'mr-12'}`}>
        <div
          className={`
            px-3 py-2 rounded-lg relative
            ${isUser 
              ? 'bg-telegram-user rounded-message-user shadow-message' 
              : 'bg-white rounded-message-interlocutor shadow-message'
            }
          `}
        >
          <p className="text-telegram-text text-[15px] leading-relaxed whitespace-pre-wrap break-words">
            {message.text}
          </p>
          
        </div>
        
        {showTime && (
          <div className={`flex items-center mt-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
            <span className="text-xs text-telegram-time px-1">
              {message.time}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export default Message