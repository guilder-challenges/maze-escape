/**
 * Reference implementation of the maze solver
 * This is the WORKING solution - not shown to builders
 *
 * Uses DFS with backtracking - simple and effective
 */

import type { MazeAPI, Direction, Position } from "../src/types.js"

function posKey(pos: Position): string {
  return `${pos.x},${pos.y}`
}

function getOpposite(dir: Direction): Direction {
  switch (dir) {
    case "up": return "down"
    case "down": return "up"
    case "left": return "right"
    case "right": return "left"
  }
}

export function solveMazeReference(api: MazeAPI): void {
  // Already at exit?
  if (api.isAtExit()) return

  const visited = new Set<string>()

  function dfs(): boolean {
    const pos = api.getPosition()
    const key = posKey(pos)

    // Check if at exit
    if (api.isAtExit()) return true

    // Already visited this cell
    if (visited.has(key)) return false

    // Mark as visited
    visited.add(key)

    // Try all available moves
    const moves = api.getAvailableMoves()
    for (const dir of moves) {
      // Move in direction
      if (api.move(dir)) {
        // Recurse
        if (dfs()) return true

        // Backtrack
        api.move(getOpposite(dir))
      }
    }

    return false
  }

  dfs()
}
