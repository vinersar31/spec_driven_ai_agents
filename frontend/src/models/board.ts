import { Task } from './task';
import type { TaskColumn } from './task';

export interface BoardColumn {
  id: TaskColumn;
  name: string;
  taskIds: string[];
}

export interface BoardState {
  columns: BoardColumn[];
  tasks: Record<string, Task>;
}

export class Board {
  columns: BoardColumn[];
  tasks: Record<string, Task>;

  constructor() {
    this.columns = [
      { id: 'tasks', name: 'Tasks', taskIds: [] },
      { id: 'meetings', name: 'Meetings', taskIds: [] },
      { id: 'backburner', name: 'Backburner', taskIds: [] },
    ];
    this.tasks = {};
  }

  addTask(task: Task) {
    this.tasks[task.id] = task;
    const col = this.columns.find(c => c.id === task.column);
    if (col) col.taskIds.push(task.id);
  }

  moveTask(taskId: string, toColumn: TaskColumn) {
    const task = this.tasks[taskId];
    if (!task) return;
    const fromCol = this.columns.find(c => c.id === task.column);
    const toCol = this.columns.find(c => c.id === toColumn);
    if (fromCol && toCol) {
      fromCol.taskIds = fromCol.taskIds.filter(id => id !== taskId);
      toCol.taskIds.push(taskId);
      task.column = toColumn;
    }
  }

  removeTask(taskId: string) {
    const task = this.tasks[taskId];
    if (!task) return;
    const col = this.columns.find(c => c.id === task.column);
    if (col) col.taskIds = col.taskIds.filter(id => id !== taskId);
    delete this.tasks[taskId];
  }

  reorderTask(columnId: TaskColumn, fromIndex: number, toIndex: number) {
    const col = this.columns.find(c => c.id === columnId);
    if (!col) return;
    const [removed] = col.taskIds.splice(fromIndex, 1);
    col.taskIds.splice(toIndex, 0, removed);
  }
}
