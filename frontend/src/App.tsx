
import { useState, useEffect } from 'react';
import { Board } from './components/Board';
import { TaskForm } from './components/TaskForm';
import { Board as BoardModel } from './models/board';
import type { TaskColumn } from './models/task';
import { saveBoardToStorage, loadBoardFromStorage } from './services/storage';


function getDefaultBoard() {
  const board = new BoardModel();
  // Add a few placeholder tasks
  board.addTask({
    id: '1',
    title: 'Design UI',
    deadline: new Date(Date.now() + 86400000).toISOString(),
    description: 'Create wireframes for the main board and task card.',
    column: 'tasks',
  });
  board.addTask({
    id: '2',
    title: 'Team Meeting',
    deadline: new Date(Date.now() + 2 * 86400000).toISOString(),
    description: 'Discuss requirements and assign roles.',
    column: 'meetings',
  });
  board.addTask({
    id: '3',
    title: 'Refactor drag-and-drop',
    deadline: new Date(Date.now() + 3 * 86400000).toISOString(),
    description: 'Improve accessibility and keyboard support.',
    column: 'backburner',
  });
  return board;
}


function App() {
  const [board, setBoard] = useState(() => {
    const loaded = loadBoardFromStorage();
    return loaded ? loaded : getDefaultBoard();
  });
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState<any | null>(null);

  useEffect(() => {
    saveBoardToStorage(board);
  }, [board]);

  const handleAddTask = (task: { title: string; deadline: string; description: string; column: TaskColumn }) => {
    const newBoard = new BoardModel();
    Object.assign(newBoard, board);
    newBoard.addTask({
      id: Date.now().toString(),
      ...task,
    });
    setBoard({ ...newBoard });
  };

  const handleEditTask = (task: any) => {
    setEditTask(task);
    setShowForm(true);
  };

  const handleSaveEditTask = (updated: { title: string; deadline: string; description: string; column: TaskColumn }) => {
    if (!editTask) return;
    const newBoard = new BoardModel();
    Object.assign(newBoard, board);
    newBoard.removeTask(editTask.id);
    newBoard.addTask({
      id: editTask.id,
      ...updated,
    });
    setBoard({ ...newBoard });
    setEditTask(null);
  };

  const handleDeleteTask = (taskId: string) => {
    const newBoard = new BoardModel();
    Object.assign(newBoard, board);
    newBoard.removeTask(taskId);
    setBoard({ ...newBoard });
  };

  const handleMoveTask = (taskId: string, toColumn: TaskColumn, _toIndex: number) => {
    const newBoard = new BoardModel();
    Object.assign(newBoard, board);
    newBoard.moveTask(taskId, toColumn);
    setBoard({ ...newBoard });
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="p-4 bg-blue-600 text-white text-2xl font-bold flex items-center justify-between">
        <span>Simple Web Task Manager</span>
        <button
          className="bg-white text-blue-600 font-semibold px-4 py-2 rounded shadow hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
          onClick={() => { setEditTask(null); setShowForm(true); }}
        >
          + Add Task
        </button>
      </header>
      <Board
        board={board}
        onEditTask={handleEditTask}
        onDeleteTask={handleDeleteTask}
        onMoveTask={handleMoveTask}
      />
      <TaskForm
        open={showForm}
        onClose={() => { setShowForm(false); setEditTask(null); }}
        onSubmit={editTask ? handleSaveEditTask : handleAddTask}
        initial={editTask ? {
          title: editTask.title,
          deadline: editTask.deadline,
          description: editTask.description,
          column: editTask.column,
        } : undefined}
      />
    </main>
  );
}

export default App;
