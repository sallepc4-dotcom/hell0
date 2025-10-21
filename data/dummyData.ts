
import type { Chat } from '../types';

export const DUMMY_CHATS: Chat[] = [
  {
    id: '1',
    user: {
      id: 'user1',
      name: 'Alice',
      avatar: 'https://picsum.photos/seed/alice/200/200',
      onlineStatus: 'online',
    },
    messages: [
      { id: 'm1', text: 'Hey, how are you?', timestamp: '10:30 AM', senderId: 'user1' },
      { id: 'm2', text: 'I am good, thanks! How about you?', timestamp: '10:31 AM', senderId: 'me' },
      { id: 'm3', text: 'Doing great! Just working on a new project.', timestamp: '10:32 AM', senderId: 'user1' },
      { id: 'm4', text: 'That sounds exciting! Tell me more.', timestamp: '10:32 AM', senderId: 'me' },
    ],
  },
  {
    id: '2',
    user: {
      id: 'user2',
      name: 'Bob',
      avatar: 'https://picsum.photos/seed/bob/200/200',
      onlineStatus: 'typing...',
    },
    messages: [
      { id: 'm5', text: 'Did you see the game last night?', timestamp: 'Yesterday', senderId: 'user2' },
      { id: 'm6', text: 'Yeah, it was intense! That last goal was amazing.', timestamp: 'Yesterday', senderId: 'me' },
    ],
  },
  {
    id: '3',
    user: {
      id: 'user3',
      name: 'Charlie',
      avatar: 'https://picsum.photos/seed/charlie/200/200',
      onlineStatus: 'Last seen today at 8:15 AM',
    },
    messages: [
      { id: 'm7', text: 'Are we still on for lunch tomorrow?', timestamp: 'Yesterday', senderId: 'user3' },
    ],
  },
   {
    id: '4',
    user: {
      id: 'user4',
      name: 'Diana',
      avatar: 'https://picsum.photos/seed/diana/200/200',
      onlineStatus: 'online',
    },
    messages: [
      { id: 'm8', text: 'Can you send me the report?', timestamp: 'Wednesday', senderId: 'user4' },
      { id: 'm9', text: 'Sure, I will send it in 5.', timestamp: 'Wednesday', senderId: 'me' },
    ],
  },
  {
    id: '5',
    user: {
      id: 'user5',
      name: 'Eva',
      avatar: 'https://picsum.photos/seed/eva/200/200',
      onlineStatus: 'offline',
    },
    messages: [
      { id: 'm10', text: 'Happy Birthday!', timestamp: 'Tuesday', senderId: 'user5' },
    ],
  },
];
