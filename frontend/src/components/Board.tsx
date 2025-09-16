

import React from 'react';
import type { BoardColumn, BoardState } from '../models/board';
import type { TaskColumn } from '../models/task';
import { Column } from './Column';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { DragEndEvent } from '@dnd-kit/core';


interface BoardProps {
  board: BoardState;
  onEditTask?: (task: any) => void;
  onDeleteTask?: (taskId: string) => void;
  onMoveTask?: (taskId: string, toColumn: TaskColumn, toIndex: number) => void;
}


export const Board: React.FC<BoardProps> = ({ board, onEditTask, onDeleteTask, onMoveTask }) => {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || !active) return;
    // Example: active.id = 'tasks:0', over.id = 'meetings:1'
    const [fromColId] = active.id.toString().split(':');
    const [toColId, toIndex] = over.id.toString().split(':');
    if (fromColId && toColId && fromColId !== toColId && onMoveTask) {
      onMoveTask(active.data?.current?.taskId || '', toColId as TaskColumn, Number(toIndex));
    }
    // For reordering within the same column, you can add logic here
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
  <div className="flex gap-6 md:gap-8 overflow-x-auto p-4 md:p-8 min-h-[80vh] bg-gradient-to-br from-blue-50 to-gray-100" role="list" aria-label="Board columns">
        {board.columns.map((col: BoardColumn) => (
          <SortableContext
            key={col.id}
            items={col.taskIds.map((_, idx) => `${col.id}:${idx}`)}
            strategy={verticalListSortingStrategy}
          >
            <Column
              id={col.id}
              name={col.name}
              tasks={col.taskIds.map(id => board.tasks[id])}
              onEditTask={onEditTask}
              onDeleteTask={onDeleteTask}
              // Add drag-and-drop props as needed
            />
          </SortableContext>
        ))}
      </div>
    </DndContext>
  );
};
