import { Board } from "../types/gameTypes";
import { checkWinner } from "./gameLogic";

export function hardMove(board: Board): number {

  function minimax(newBoard: Board, isMax: boolean): number {

    const winner = checkWinner(newBoard);

    if (winner === "O") return 1;
    if (winner === "X") return -1;

    if (newBoard.every(c => c !== null)) return 0;

    let best = isMax ? -Infinity : Infinity;

    newBoard.forEach((cell, i) => {
      if (cell === null) {

        newBoard[i] = isMax ? "O" : "X";

        const score = minimax(newBoard, !isMax);

        newBoard[i] = null;

        best = isMax
          ? Math.max(score, best)
          : Math.min(score, best);
      }
    });

    return best;
  }

  let bestScore = -Infinity;
  let move = 0;

  board.forEach((cell, i) => {
    if (cell === null) {

      board[i] = "O";

      const score = minimax(board, false);

      board[i] = null;

      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  });

  return move;
}
