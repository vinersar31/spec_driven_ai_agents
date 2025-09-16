import React, { useState } from 'react';
import type { TaskColumn } from '../models/task';

interface TaskFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (task: { title: string; deadline: string; description: string; column: TaskColumn }) => void;
  initial?: { title: string; deadline: string; description: string; column: TaskColumn };
}

export const TaskForm: React.FC<TaskFormProps> = ({ open, onClose, onSubmit, initial }) => {
  const [title, setTitle] = useState(initial?.title || '');
  const [deadline, setDeadline] = useState(initial?.deadline || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [column, setColumn] = useState<TaskColumn>(initial?.column || 'tasks');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !deadline) return;
    onSubmit({ title, deadline, description, column });
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <form className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md flex flex-col gap-4" onSubmit={handleSubmit}>
        <h2 className="text-xl font-bold mb-2">{initial ? 'Edit Task' : 'Add Task'}</h2>
        <input
          className="border rounded px-3 py-2"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          maxLength={200}
          required
        />
        <input
          className="border rounded px-3 py-2"
          type="date"
          value={deadline.slice(0, 10)}
          onChange={e => setDeadline(e.target.value + 'T23:59:59.999Z')}
          required
        />
        <textarea
          className="border rounded px-3 py-2"
          placeholder="Description (optional)"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <select className="border rounded px-3 py-2" value={column} onChange={e => setColumn(e.target.value as TaskColumn)}>
          <option value="tasks">Tasks</option>
          <option value="meetings">Meetings</option>
          <option value="backburner">Backburner</option>
        </select>
        <div className="flex gap-2 justify-end mt-2">
          <button type="button" className="px-4 py-2 rounded bg-gray-200" onClick={onClose}>Cancel</button>
          <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">{initial ? 'Save' : 'Add'}</button>
        </div>
      </form>
    </div>
  );
};
