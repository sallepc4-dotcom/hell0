
import React from 'react';
import type { Message as MessageType } from '../types';

interface MessageProps {
  message: MessageType;
}

export const Message: React.FC<MessageProps> = ({ message }) => {
  const isSentByMe = message.senderId === 'me';

  const messageClasses = isSentByMe
    ? 'bg-emerald-200 self-end'
    : 'bg-white self-start';
  
  const containerClasses = isSentByMe ? 'justify-end' : 'justify-start';

  return (
    <div className={`flex ${containerClasses}`}>
      <div className={`max-w-md p-3 rounded-lg shadow-md ${messageClasses}`}>
        <p className="text-sm text-gray-800">{message.text}</p>
        <p className="text-xs text-right text-gray-500 mt-1">{message.timestamp}</p>
      </div>
    </div>
  );
};
