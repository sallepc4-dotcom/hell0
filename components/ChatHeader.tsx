
import React from 'react';
import type { User } from '../types';

interface ChatHeaderProps {
  user: User;
}

const SearchIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" className="text-gray-500">
        <path fill="currentColor" d="M15.9 14.3H15l-.3-.3c1-1.1 1.6-2.7 1.6-4.3 0-3.7-3-6.7-6.7-6.7S3 6 3 9.7s3 6.7 6.7 6.7c1.6 0 3.2-.6 4.3-1.6l.3.3v.8l5.1 5.1 1.5-1.5-5-5.1zm-6.2 0c-2.6 0-4.6-2.1-4.6-4.6s2.1-4.6 4.6-4.6 4.6 2.1 4.6 4.6-2.1 4.6-4.6 4.6z"></path>
    </svg>
);

const MenuIcon = () => (
     <svg viewBox="0 0 24 24" width="24" height="24" className="text-gray-500">
        <path fill="currentColor" d="M12 7c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path>
    </svg>
);

export const ChatHeader: React.FC<ChatHeaderProps> = ({ user }) => {
  return (
    <header className="bg-gray-100 p-3 flex justify-between items-center border-b border-gray-200">
      <div className="flex items-center">
        <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full mr-3" />
        <div>
          <p className="font-semibold text-gray-800">{user.name}</p>
          <p className="text-xs text-gray-600">{user.onlineStatus}</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <button className="hover:bg-gray-200 p-2 rounded-full"><SearchIcon /></button>
        <button className="hover:bg-gray-200 p-2 rounded-full"><MenuIcon /></button>
      </div>
    </header>
  );
};
