import React from 'react';
import type { Task } from '../models/task';

interface TaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (taskId: string) => void;
  draggableProps?: React.HTMLAttributes<HTMLDivElement>;
  dragHandleProps?: React.HTMLAttributes<HTMLDivElement>;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onEdit,
  onDelete,
  draggableProps = {},
  dragHandleProps = {},
}) => {
  return (
    <div
      className="bg-white rounded-xl shadow-md p-4 flex flex-col gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-100 hover:shadow-lg transition-shadow duration-200 group"
      tabIndex={0}
      aria-label={`Task: ${task.title}`}
      {...draggableProps}
    >
      <div className="flex justify-between items-center mb-1">
        <h3 className="font-semibold text-lg truncate text-gray-900" title={task.title}>{task.title}</h3>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          {onEdit && (
            <button
              className="text-blue-600 hover:underline text-xs font-medium px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              onClick={e => { e.stopPropagation(); onEdit(task); }}
              aria-label="Edit task"
              tabIndex={0}
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              className="text-red-600 hover:underline text-xs font-medium px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
              onClick={e => { e.stopPropagation(); onDelete(task.id); }}
              aria-label="Delete task"
              tabIndex={0}
            >
              Delete
            </button>
          )}
        </div>
      </div>
      {task.deadline && (
        <div className="text-xs text-gray-500 font-medium">Due: {new Date(task.deadline).toLocaleDateString()}</div>
      )}
      {task.description && (
        <div className="text-sm text-gray-700 line-clamp-2 italic">{task.description}</div>
      )}
      <div
        className="drag-handle mt-2 cursor-move flex items-center gap-1 text-gray-400 group-hover:text-blue-400"
        aria-label="Drag handle"
        tabIndex={0}
        {...dragHandleProps}
      >
        <svg width="20" height="20" fill="currentColor" className="" viewBox="0 0 20 20"><circle cx="5" cy="5" r="2"/><circle cx="5" cy="10" r="2"/><circle cx="5" cy="15" r="2"/><circle cx="15" cy="5" r="2"/><circle cx="15" cy="10" r="2"/><circle cx="15" cy="15" r="2"/></svg>
        <span className="text-xs">Drag</span>
      </div>
    </div>
  );
};
