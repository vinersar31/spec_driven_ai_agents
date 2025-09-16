import type { TaskColumn } from './task';

export interface Column {
  id: TaskColumn;
  name: string;
}

export const COLUMNS: Column[] = [
  { id: 'tasks', name: 'Tasks' },
  { id: 'meetings', name: 'Meetings' },
  { id: 'backburner', name: 'Backburner' },
];

export function getColumnName(id: TaskColumn): string {
  const col = COLUMNS.find(c => c.id === id);
  return col ? col.name : '';
}
