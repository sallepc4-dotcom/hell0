
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { DUMMY_CHATS } from './data/dummyData';
import type { Chat, Message } from './types';

function App() {
  const [chats, setChats] = useState<Chat[]>(DUMMY_CHATS);
  const [selectedChatId, setSelectedChatId] = useState<string | null>('1');

  const handleSelectChat = (id: string) => {
    setSelectedChatId(id);
  };

  const handleSendMessage = (chatId: string, message: Message) => {
    setChats(prevChats =>
      prevChats.map(chat =>
        chat.id === chatId
          ? { ...chat, messages: [...chat.messages, message] }
          : chat
      )
    );
  };

  const selectedChat = chats.find(chat => chat.id === selectedChatId) || null;

  return (
    <div className="w-full h-screen bg-gray-200 text-gray-800 flex antialiased">
      <div className="h-full w-full flex">
          <Sidebar
            chats={chats}
            onSelectChat={handleSelectChat}
            selectedChatId={selectedChatId}
          />
          <ChatWindow chat={selectedChat} onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
}

export default App;
