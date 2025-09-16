import type { BoardState } from '../models/board';

const STORAGE_KEY = 'simple-web-task-manager-board';

export function saveBoardToStorage(board: BoardState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Failed to save board to localStorage', e);
  }
}

export function loadBoardFromStorage(): BoardState | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data) as BoardState;
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Failed to load board from localStorage', e);
    return null;
  }
}
