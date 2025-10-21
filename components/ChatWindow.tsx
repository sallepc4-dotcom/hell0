
import React from 'react';
import type { Chat, Message } from '../types';
import { ChatHeader } from './ChatHeader';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { getSmartReply } from '../services/geminiService';

interface ChatWindowProps {
  chat: Chat | null;
  onSendMessage: (chatId: string, message: Message) => void;
}

const WelcomePlaceholder = () => (
    <div className="flex flex-col items-center justify-center h-full text-center bg-[#f0f2f5]">
        <svg viewBox="0 0 24 24" width="250" height="250" className="text-gray-300">
          <path fill="currentColor" d="M16.5 13.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm-6 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm-5-3h19v12H5.5c-1.1 0-2-.9-2-2V10.5c0-.83.67-1.5 1.5-1.5H5c-.55 0-1 .45-1 1v.5h2v-1zM20.5 2h-17C2.67 2 2 2.67 2 3.5V18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V3.5c0-.83-.67-1.5-1.5-1.5zM19 18H5c-.55 0-1-.45-1-1V5h15v12c0 .55-.45 1-1 1z"></path>
        </svg>
        <h1 className="text-3xl text-gray-600 mt-4">WhatsApp Web</h1>
        <p className="text-gray-500 mt-2">Send and receive messages without keeping your phone online.</p>
        <p className="text-gray-500">Use WhatsApp on up to 4 linked devices and 1 phone at the same time.</p>
    </div>
);

export const ChatWindow: React.FC<ChatWindowProps> = ({ chat, onSendMessage }) => {
  const [suggestedReply, setSuggestedReply] = React.useState('');
  const [isLoadingSuggestion, setIsLoadingSuggestion] = React.useState(false);

  const handleSendMessage = (text: string) => {
    if (chat) {
      const newMessage: Message = {
        id: `m${Date.now()}`,
        text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        senderId: 'me',
      };
      onSendMessage(chat.id, newMessage);
      setSuggestedReply('');
    }
  };

  const handleSuggestReply = async () => {
    if (!chat || chat.messages.length === 0) return;
    setIsLoadingSuggestion(true);
    const reply = await getSmartReply(chat.messages);
    setSuggestedReply(reply);
    setIsLoadingSuggestion(false);
  };
  
  if (!chat) {
    return (
      <div className="flex-1 flex flex-col bg-gray-100">
        <WelcomePlaceholder />
      </div>
    );
  }

  return (
    <div 
        className="flex-1 flex flex-col bg-cover bg-center" 
        style={{backgroundImage: "url('https://picsum.photos/seed/bg/1600/1200')"}}
    >
      <div className="flex-1 flex flex-col bg-black bg-opacity-30">
        <ChatHeader user={chat.user} />
        <MessageList messages={chat.messages} />
        <MessageInput
          onSendMessage={handleSendMessage}
          onSuggestReply={handleSuggestReply}
          suggestedReply={suggestedReply}
          isLoadingSuggestion={isLoadingSuggestion}
          setSuggestedReply={setSuggestedReply}
        />
      </div>
    </div>
  );
};
