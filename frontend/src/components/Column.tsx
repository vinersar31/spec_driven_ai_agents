import React from 'react';
import type { Task } from '../models/task';
import { TaskCard } from './TaskCard';

interface ColumnProps {
  id: string;
  name: string;
  tasks: Task[];
  onEditTask?: (task: Task) => void;
  onDeleteTask?: (taskId: string) => void;
  draggableProps?: React.HTMLAttributes<HTMLDivElement>;
  dragHandleProps?: React.HTMLAttributes<HTMLDivElement>;
}

export const Column: React.FC<ColumnProps> = (props) => {
  const { name, tasks, onEditTask, onDeleteTask, draggableProps = {}, dragHandleProps = {} } = props;
  return (
    <div className="bg-white/90 shadow-lg rounded-2xl p-4 flex-1 min-w-[280px] max-w-[350px] border border-gray-200 hover:shadow-2xl transition-shadow duration-200" {...draggableProps}>
      <h2 className="font-bold text-xl mb-4 text-blue-700 tracking-wide flex items-center gap-2" {...dragHandleProps}>
        <span className="inline-block w-2 h-2 rounded-full bg-blue-400"></span>
        {name}
      </h2>
      <div role="list" aria-label={name} className="flex flex-col gap-3">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
};
