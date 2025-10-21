
import React from 'react';
import type { Chat } from '../types';
import { ChatItem } from './ChatItem';

interface ChatListProps {
  chats: Chat[];
  onSelectChat: (id: string) => void;
  selectedChatId: string | null;
}

export const ChatList: React.FC<ChatListProps> = ({ chats, onSelectChat, selectedChatId }) => {
  return (
    <div className="flex-1 overflow-y-auto">
      {chats.map(chat => (
        <ChatItem
          key={chat.id}
          chat={chat}
          isSelected={chat.id === selectedChatId}
          onSelectChat={onSelectChat}
        />
      ))}
    </div>
  );
};
