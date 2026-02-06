import { Board } from "../types/gameTypes";

export function easyMove(board: Board) {
  const empty = board
    .map((v, i) => v === null ? i : null)
    .filter(v => v !== null);

  return empty[Math.floor(Math.random() * empty.length)];
}
