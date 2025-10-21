
import React from 'react';
import type { Chat } from '../types';
import { ChatList } from './ChatList';

interface SidebarProps {
  chats: Chat[];
  onSelectChat: (id: string) => void;
  selectedChatId: string | null;
}

const StatusIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" className="text-gray-500">
        <path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2ZM12 20C7.6 20 4 16.4 4 12S7.6 4 12 4 20 7.6 20 12 16.4 20 12 20ZM12.5 11.5V6H11V13H18V11.5H12.5Z"></path>
    </svg>
);

const NewChatIcon = () => (
     <svg viewBox="0 0 24 24" width="24" height="24" className="text-gray-500">
        <path fill="currentColor" d="M19 11.5h-5.5V6h-3v5.5H5v3h5.5V20h3v-5.5H19z"></path>
    </svg>
);

const MenuIcon = () => (
     <svg viewBox="0 0 24 24" width="24" height="24" className="text-gray-500">
        <path fill="currentColor" d="M12 7c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path>
    </svg>
);


export const Sidebar: React.FC<SidebarProps> = ({ chats, onSelectChat, selectedChatId }) => {
  return (
    <div className="w-full md:w-[30%] xl:w-[25%] h-screen bg-white border-r border-gray-200 flex flex-col">
      {/* Sidebar Header */}
      <header className="bg-gray-100 p-3 flex justify-between items-center">
        <img src="https://picsum.photos/seed/my-avatar/40/40" alt="My Avatar" className="w-10 h-10 rounded-full" />
        <div className="flex items-center space-x-4">
            <button className="hover:bg-gray-200 p-2 rounded-full"><StatusIcon /></button>
            <button className="hover:bg-gray-200 p-2 rounded-full"><NewChatIcon /></button>
            <button className="hover:bg-gray-200 p-2 rounded-full"><MenuIcon /></button>
        </div>
      </header>

      {/* Search Bar */}
      <div className="p-2 bg-gray-50 border-b border-gray-200">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search or start new chat"
            className="w-full pl-10 pr-4 py-2 bg-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>
      
      {/* Chat List */}
      <ChatList chats={chats} onSelectChat={onSelectChat} selectedChatId={selectedChatId} />
    </div>
  );
};
