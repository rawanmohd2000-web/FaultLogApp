export interface Fault {
  id?: number;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'unsolved' | 'in-progress' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id?: number;
  username: string;
  password: string;
}
