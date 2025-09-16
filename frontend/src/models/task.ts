export type TaskColumn = 'tasks' | 'meetings' | 'backburner';

export interface TaskProps {
  id: string;
  title: string;
  deadline: string; // ISO date string
  description?: string;
  column: TaskColumn;
}

export class Task {
  id: string;
  title: string;
  deadline: string;
  description: string;
  column: TaskColumn;

  constructor({ id, title, deadline, description, column }: TaskProps) {
    if (!title || title.trim().length === 0) {
      throw new Error('Task title is required');
    }
    if (title.length > 200) {
      throw new Error('Task title must be at most 200 characters');
    }
    if (!deadline || isNaN(Date.parse(deadline))) {
      throw new Error('Task deadline must be a valid ISO date string');
    }
    if (new Date(deadline) <= new Date()) {
      throw new Error('Task deadline must be in the future');
    }
    if (!['tasks', 'meetings', 'backburner'].includes(column)) {
      throw new Error('Task column must be one of: tasks, meetings, backburner');
    }
    this.id = id;
    this.title = title;
    this.deadline = deadline;
    this.description = description ?? '';
    this.column = column;
  }
}
