/**
 * Maze Challenge Types
 */

export type Direction = "up" | "down" | "left" | "right"

export interface Position {
  x: number
  y: number
}

/**
 * The API exposed to the builder's solver function.
 * This is the ONLY way to interact with the maze.
 */
export interface MazeAPI {
  /**
   * Get your current position in the maze
   */
  getPosition(): Position

  /**
   * Get available moves from current position (directions without walls)
   */
  getAvailableMoves(): Direction[]

  /**
   * Move in a direction.
   * @returns true if move was successful, false if blocked by wall
   */
  move(direction: Direction): boolean

  /**
   * Check if you've reached the exit
   */
  isAtExit(): boolean

  /**
   * Get total steps taken so far
   */
  getStepCount(): number
}

/**
 * Maze data format (internal - not exposed to solver)
 */
export interface MazeData {
  width: number
  height: number
  start: Position
  exit: Position
  walls: Position[]
}
