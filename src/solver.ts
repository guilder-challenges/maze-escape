/**
 * Maze Solver
 *
 * Your task: Implement this function to escape any maze.
 *
 * You have access to the MazeAPI which lets you:
 * - getPosition() - Get your current position
 * - getAvailableMoves() - Get directions you can move (no walls)
 * - move(direction) - Move in a direction
 * - isAtExit() - Check if you've reached the exit
 * - getStepCount() - Get total steps taken
 *
 * Your function should navigate to the exit.
 * The function should return/complete when isAtExit() returns true.
 */

import type { MazeAPI } from "./types.js"

export function solveMaze(api: MazeAPI): void {
  // TODO: Implement your maze-solving algorithm here
  //
  // Example (this won't work for most mazes):
  // while (!api.isAtExit()) {
  //   const moves = api.getAvailableMoves()
  //   if (moves.length > 0) {
  //     api.move(moves[0])
  //   }
  // }

  throw new Error("Not implemented - your job is to implement this!")
}
