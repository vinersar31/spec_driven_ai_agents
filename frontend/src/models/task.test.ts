import { describe, it, expect } from 'vitest';
import { Task } from './task.ts';
import type { TaskColumn } from './task.ts';

// Sample valid task data
const validTask = {
  id: '1',
  title: 'Test Task',
  deadline: new Date(Date.now() + 86400000).toISOString(), // 1 day in future
  description: 'A sample task',
  column: 'tasks' as TaskColumn,
};

describe('Task entity', () => {
  it('should create a valid Task', () => {
  const task = new Task({ ...validTask, column: validTask.column as TaskColumn });
    expect(task.id).toBe(validTask.id);
    expect(task.title).toBe(validTask.title);
    expect(task.deadline).toBe(validTask.deadline);
    expect(task.description).toBe(validTask.description);
    expect(task.column).toBe(validTask.column);
  });

  it('should require a title', () => {
  expect(() => new Task({ ...validTask, title: '', column: validTask.column as TaskColumn })).toThrow();
  });

  it('should require deadline to be in the future', () => {
    const pastDeadline = new Date(Date.now() - 86400000).toISOString();
    expect(() => new Task({ ...validTask, deadline: pastDeadline, column: validTask.column as TaskColumn })).toThrow();
  });

  it('should default description to empty if not provided', () => {
    const task = new Task({ ...validTask, description: undefined, column: validTask.column as TaskColumn });
    expect(task.description).toBe('');
  });
});
