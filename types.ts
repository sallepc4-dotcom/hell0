
export interface User {
  id: string;
  name: string;
  avatar: string;
  onlineStatus: 'online' | 'offline' | string;
}

export interface Message {
  id: string;
  text: string;
  timestamp: string;
  senderId: string;
}

export interface Chat {
  id: string;
  user: User;
  messages: Message[];
}
