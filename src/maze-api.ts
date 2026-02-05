/**
 * MazeAPI factory for creating maze instances
 * This is exported to allow the solver to be tested
 */

import { Maze } from "./maze.js"
import type { MazeAPI, MazeData } from "./types.js"

/**
 * Create a MazeAPI instance from maze data
 */
export function createMazeAPI(mazeData: MazeData): MazeAPI {
  return new Maze(mazeData)
}

// Re-export types for convenience
export type { MazeAPI, Position, Direction, MazeData } from "./types.js"
