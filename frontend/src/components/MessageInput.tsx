import React, { useState, useRef, KeyboardEvent } from 'react'
import { Send } from 'lucide-react'

interface MessageInputProps {
  onSendMessage: (text: string) => void
  disabled?: boolean
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, disabled = false }) => {
  const [inputText, setInputText] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    if (inputText.trim() && !disabled) {
      onSendMessage(inputText.trim())
      setInputText('')
      
      // Сброс высоты textarea
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = () => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    // Можно добавить обработку вставки файлов/изображений
    console.log('Paste event:', e.clipboardData.items)
  }

  return (
    <div className="bg-white border-t border-telegram-border py-3 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end space-x-3">
          {/* Поле ввода */}
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              onInput={handleInput}
              onPaste={handlePaste}
              disabled={disabled}
              placeholder="Сообщение"
              className={`
                w-full resize-none bg-telegram-input rounded-2xl px-4 py-3 pr-12
                text-telegram-text placeholder-telegram-time
                border-none focus:outline-none focus:ring-2 focus:ring-telegram-send/30
                disabled:opacity-50 disabled:cursor-not-allowed
                max-h-32 min-h-[44px]
                transition-all duration-200
              `}
              rows={1}
            />
              <button
                onClick={handleSend}
                disabled={disabled}
                className="absolute right-3 bottom-2.5 p-1.5 bg-telegram-send text-white rounded-full
                         hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed
                         transition-all duration-200"
                title="Отправить"
              >
                <Send size={18} />
              </button>
          </div>
        </div>
        
        {/* Подсказка под полем ввода */}
        <div className="mt-2 text-xs text-telegram-time flex justify-between px-1">
          <span>Нажмите Enter для отправки, Shift+Enter для новой строки</span>
          <span>{inputText.length}/4096</span>
        </div>
      </div>
    </div>
  )
}

export default MessageInput