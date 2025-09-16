import { describe, it, expect } from 'vitest';
import { Board } from './board';
import { Task } from './task';

describe('Board model advanced', () => {
  it('should not add duplicate task IDs to a column', () => {
    const board = new Board();
    const task = new Task({
      id: '1',
      title: 'Task',
      deadline: new Date(Date.now() + 86400000).toISOString(),
      column: 'tasks',
    });
    board.addTask(task);
    board.addTask(task); // Add again
  const col = board.columns.find((c: { id: string }) => c.id === 'tasks');
  expect(col?.taskIds.filter((id: string) => id === task.id).length).toBe(1);
  });

  it('should not move a non-existent task', () => {
    const board = new Board();
    board.moveTask('notfound', 'meetings');
    expect(Object.keys(board.tasks)).toHaveLength(0);
  });

  it('should reorder tasks within a column', () => {
    const board = new Board();
    const t1 = new Task({ id: '1', title: 'A', deadline: new Date(Date.now() + 86400000).toISOString(), column: 'tasks' });
    const t2 = new Task({ id: '2', title: 'B', deadline: new Date(Date.now() + 86400000).toISOString(), column: 'tasks' });
    board.addTask(t1);
    board.addTask(t2);
    board.reorderTask('tasks', 0, 1);
  const col = board.columns.find((c: { id: string }) => c.id === 'tasks');
  expect(col?.taskIds).toEqual(['2', '1']);
  });

  it('should handle removing a task that does not exist', () => {
    const board = new Board();
    board.removeTask('notfound');
    expect(Object.keys(board.tasks)).toHaveLength(0);
  });
});
