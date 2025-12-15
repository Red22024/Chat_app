import React from 'react'
import { RefreshCw } from 'lucide-react'

interface HeaderProps {
  onRefresh?: () => void
}

const Header: React.FC<HeaderProps> = ({ onRefresh }) => {
  return (
    <header className="bg-white shadow-sm border-b border-telegram-border">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-10 h-10 bg-telegram-send rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-lg">С</span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          
          <div>
            <h1 className="font-semibold text-telegram-text">Chat</h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={onRefresh}
            className="p-2 rounded-full hover:bg-telegram-input transition-colors"
            title="Обновить сообщения"
          >
            <RefreshCw size={20} className="text-telegram-time" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header