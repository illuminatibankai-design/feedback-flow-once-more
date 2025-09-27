export type User = {
  id: string;
  displayName: string;
  email: string;
  avatarUrl: string;
};

export type Post = {
  id: string;
  author: User;
  title: string;
  content: string;
  imageUrl?: string;
  videoUrl?: string;
  createdAt: number; // timestamp
};

export type Poll = {
  id: string;
  question: string;
  optionOne: {
    text: string;
    imageUrl: string;
    votes: number;
  };
  optionTwo: {
    text: string;
    imageUrl: string;
    votes: number;
  };
  createdAt: number;
};

export type CompanyFeedback = {
  id: string;
  userId: string;
  company: string;
  feedback: string;
  createdAt: number;
};

export type ChatMessage = {
  id: string;
  text: string;
  senderId: string;
  createdAt: number;
};

export type Conversation = {
  id: string;
  participantIds: string[];
  participants: User[];
  lastMessage: ChatMessage;
};
