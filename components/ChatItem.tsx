
import React from 'react';
import type { Chat } from '../types';

interface ChatItemProps {
  chat: Chat;
  isSelected: boolean;
  onSelectChat: (id: string) => void;
}

export const ChatItem: React.FC<ChatItemProps> = ({ chat, isSelected, onSelectChat }) => {
  const lastMessage = chat.messages[chat.messages.length - 1];

  return (
    <div
      onClick={() => onSelectChat(chat.id)}
      className={`flex items-center p-3 cursor-pointer border-b border-gray-200 transition-colors duration-200 ${
        isSelected ? 'bg-gray-200' : 'hover:bg-gray-100'
      }`}
    >
      <img src={chat.user.avatar} alt={chat.user.name} className="w-12 h-12 rounded-full mr-4" />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center">
          <p className="text-md font-semibold text-gray-800 truncate">{chat.user.name}</p>
          <p className="text-xs text-gray-500">{lastMessage?.timestamp}</p>
        </div>
        <p className="text-sm text-gray-600 truncate">{lastMessage?.text}</p>
      </div>
    </div>
  );
};
