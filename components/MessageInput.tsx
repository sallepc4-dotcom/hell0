
import React, { useState, useEffect } from 'react';

interface MessageInputProps {
  onSendMessage: (text: string) => void;
  onSuggestReply: () => void;
  suggestedReply: string;
  isLoadingSuggestion: boolean;
  setSuggestedReply: (reply: string) => void;
}

const EmojiIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" className="text-gray-500">
        <path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8zm-2.5-6c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5-1.5-.7-1.5-1.5.7-1.5 1.5-1.5zm5 0c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5-1.5-.7-1.5-1.5.7-1.5 1.5-1.5zm-2.7-3.6c-.6.6-1.5.6-2.1 0l-.7-.7c-.6-.6-.6-1.5 0-2.1.6-.6 1.5-.6 2.1 0l.7.7c.6.6.6 1.5 0 2.1z"></path>
    </svg>
);

const AttachIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" className="text-gray-500 rotate-45">
        <path fill="currentColor" d="M16.5 6V4.5c0-1.4-1.1-2.5-2.5-2.5S11.5 3.1 11.5 4.5V6h-1V4.5C10.5 2.3 12.3.5 14.5.5S18.5 2.3 18.5 4.5V6h-2zM9 18v1.5c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5V18h1v1.5c0 2.2-1.8 4-4 4s-4-1.8-4-4V18h1zm-4.5-6H18v-1.5c0-2.2-1.8-4-4-4s-4 1.8-4 4V12H7v-1.5c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5V12h-1v-1.5c0-.8-.7-1.5-1.5-1.5s-1.5.7-1.5 1.5V12z"></path>
    </svg>
);

const SendIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" className="text-white">
        <path fill="currentColor" d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
    </svg>
);

const MicIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" className="text-gray-500">
        <path fill="currentColor" d="M12 14c1.7 0 3-1.3 3-3V5c0-1.7-1.3-3-3-3S9 3.3 9 5v6c0 1.7 1.3 3 3 3zm5.3-3c0 3-2.5 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.4 2.7 6.2 6 6.7V21h2v-3.3c3.3-.5 6-3.3 6-6.7h-1.7z"></path>
    </svg>
);

const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2l4.487.653a1 1 0 01.557 1.705l-3.248 3.166.767 4.468a1 1 0 01-1.451 1.054L12 15.347l-4.009 2.108a1 1 0 01-1.451-1.054l.767-4.468-3.248-3.166a1 1 0 01.557-1.705l4.487-.653L11.033 2.744A1 1 0 0112 2z" clipRule="evenodd" />
    </svg>
);


export const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, onSuggestReply, suggestedReply, isLoadingSuggestion, setSuggestedReply }) => {
  const [inputText, setInputText] = useState('');
  
  useEffect(() => {
    if (suggestedReply) {
      setInputText(suggestedReply);
    }
  }, [suggestedReply]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText('');
      setSuggestedReply('');
    }
  };

  return (
    <div className="bg-gray-100 p-4">
      <form onSubmit={handleSubmit} className="flex items-center space-x-4">
        <button type="button" className="p-2 rounded-full hover:bg-gray-200"><EmojiIcon /></button>
        <button type="button" className="p-2 rounded-full hover:bg-gray-200"><AttachIcon /></button>
        <div className="relative flex-1">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message"
              className="w-full pl-4 pr-12 py-3 bg-white rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
             <button
              type="button"
              onClick={onSuggestReply}
              disabled={isLoadingSuggestion}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Suggest Reply with Gemini"
            >
              {isLoadingSuggestion ? (
                <svg className="animate-spin h-5 w-5 text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <SparklesIcon />
              )}
            </button>
        </div>
        {inputText ? (
          <button type="submit" className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full">
            <SendIcon />
          </button>
        ) : (
          <button type="button" className="p-2 rounded-full hover:bg-gray-200">
            <MicIcon />
          </button>
        )}
      </form>
    </div>
  );
};
