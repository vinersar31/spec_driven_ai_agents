import { describe, it, expect, beforeEach } from 'vitest';
import { Task } from './task';

// Minimal Board implementation for test scaffolding
interface BoardColumn {
  id: string;
  name: string;
  taskIds: string[];
}

interface BoardState {
  columns: BoardColumn[];
  tasks: Record<string, Task>;
}

function createBoard(): BoardState {
  return {
    columns: [
      { id: 'tasks', name: 'Tasks', taskIds: [] },
      { id: 'meetings', name: 'Meetings', taskIds: [] },
      { id: 'backburner', name: 'Backburner', taskIds: [] },
    ],
    tasks: {},
  };
}

describe('Board state and column logic', () => {
  let board: BoardState;
  let task: Task;

  beforeEach(() => {
    board = createBoard();
    task = new Task({
      id: '1',
      title: 'Test Task',
      deadline: new Date(Date.now() + 86400000).toISOString(),
      column: 'tasks',
    });
  });

  it('should add a task to the correct column', () => {
    board.tasks[task.id] = task;
    const col = board.columns.find(c => c.id === task.column)!;
    col.taskIds.push(task.id);
    expect(board.tasks[task.id]).toBe(task);
    expect(col.taskIds).toContain(task.id);
  });

  it('should move a task between columns', () => {
    board.tasks[task.id] = task;
    let fromCol = board.columns.find(c => c.id === 'tasks')!;
    let toCol = board.columns.find(c => c.id === 'meetings')!;
    fromCol.taskIds.push(task.id);
    // Move
    fromCol.taskIds = fromCol.taskIds.filter(id => id !== task.id);
    toCol.taskIds.push(task.id);
    board.tasks[task.id].column = 'meetings';
    expect(fromCol.taskIds).not.toContain(task.id);
    expect(toCol.taskIds).toContain(task.id);
    expect(board.tasks[task.id].column).toBe('meetings');
  });

  it('should remove a task from the board', () => {
    board.tasks[task.id] = task;
    const col = board.columns.find(c => c.id === task.column)!;
    col.taskIds.push(task.id);
    // Remove
    delete board.tasks[task.id];
    col.taskIds = col.taskIds.filter(id => id !== task.id);
    expect(board.tasks[task.id]).toBeUndefined();
    expect(col.taskIds).not.toContain(task.id);
  });

  it('should maintain task order within a column', () => {
    const task2 = new Task({
      id: '2',
      title: 'Second Task',
      deadline: new Date(Date.now() + 172800000).toISOString(),
      column: 'tasks',
    });
    board.tasks[task.id] = task;
    board.tasks[task2.id] = task2;
    const col = board.columns.find(c => c.id === 'tasks')!;
    col.taskIds.push(task.id, task2.id);
    expect(col.taskIds).toEqual([task.id, task2.id]);
  });
});
