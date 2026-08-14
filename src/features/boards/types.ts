export interface Board {
  _id: string;
  title: string;
  isImage: boolean;
  backgroundImageLink: string;
  description?: string;
  members: BoardMember[];
  createdAt: string;
  updatedAt: string;
}

export interface BoardMember {
  user: string;
  name: string;
  surname: string;
  email: string;
  role: string; // 'owner' | 'member'
  color?: string;
}