export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;//'pending' | 'in-progress' | 'completed';
  dueDate: Date;
}