/**
 * Maze implementation (internal - this file is HIDDEN from builders)
 *
 * The builder never sees this code. They only interact via MazeAPI.
 */

import type { Direction, Position, MazeData, MazeAPI } from "./types.js"

export class Maze implements MazeAPI {
  private position: Position
  private stepCount = 0
  private readonly wallSet: Set<string>

  constructor(private readonly data: MazeData) {
    this.position = { ...data.start }
    this.wallSet = new Set(data.walls.map((w) => `${w.x},${w.y}`))
  }

  private posKey(pos: Position): string {
    return `${pos.x},${pos.y}`
  }

  private isWall(x: number, y: number): boolean {
    // Out of bounds = wall
    if (x < 0 || y < 0 || x >= this.data.width || y >= this.data.height) {
      return true
    }
    return this.wallSet.has(`${x},${y}`)
  }

  getPosition(): Position {
    return { ...this.position }
  }

  getAvailableMoves(): Direction[] {
    const moves: Direction[] = []
    const { x, y } = this.position

    if (!this.isWall(x, y - 1)) moves.push("up")
    if (!this.isWall(x, y + 1)) moves.push("down")
    if (!this.isWall(x - 1, y)) moves.push("left")
    if (!this.isWall(x + 1, y)) moves.push("right")

    return moves
  }

  move(direction: Direction): boolean {
    const { x, y } = this.position
    let newX = x
    let newY = y

    switch (direction) {
      case "up":
        newY = y - 1
        break
      case "down":
        newY = y + 1
        break
      case "left":
        newX = x - 1
        break
      case "right":
        newX = x + 1
        break
    }

    if (this.isWall(newX, newY)) {
      return false
    }

    this.position = { x: newX, y: newY }
    this.stepCount++
    return true
  }

  isAtExit(): boolean {
    return (
      this.position.x === this.data.exit.x &&
      this.position.y === this.data.exit.y
    )
  }

  getStepCount(): number {
    return this.stepCount
  }

  // For testing/debugging only
  getExitPosition(): Position {
    return { ...this.data.exit }
  }
}

/**
 * Generate a random maze using recursive backtracking
 */
export function generateMaze(width: number, height: number): MazeData {
  // Initialize all cells as walls
  const walls = new Set<string>()
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      walls.add(`${x},${y}`)
    }
  }

  // Carve passages using recursive backtracking
  const stack: Position[] = []
  const start: Position = { x: 0, y: 0 }
  walls.delete(`${start.x},${start.y}`)
  stack.push(start)

  const directions = [
    { dx: 0, dy: -2 }, // up
    { dx: 0, dy: 2 }, // down
    { dx: -2, dy: 0 }, // left
    { dx: 2, dy: 0 }, // right
  ]

  while (stack.length > 0) {
    const current = stack[stack.length - 1]
    const { x, y } = current

    // Find unvisited neighbors (2 cells away for passage carving)
    const unvisited = directions
      .map(({ dx, dy }) => ({ x: x + dx, y: y + dy, wallX: x + dx / 2, wallY: y + dy / 2 }))
      .filter(
        ({ x: nx, y: ny }) =>
          nx >= 0 && nx < width && ny >= 0 && ny < height && walls.has(`${nx},${ny}`)
      )

    if (unvisited.length > 0) {
      // Choose random unvisited neighbor
      const next = unvisited[Math.floor(Math.random() * unvisited.length)]

      // Remove wall between current and next
      walls.delete(`${next.wallX},${next.wallY}`)
      walls.delete(`${next.x},${next.y}`)

      stack.push({ x: next.x, y: next.y })
    } else {
      stack.pop()
    }
  }

  // Place exit at far corner (or near it)
  let exit: Position = { x: width - 1, y: height - 1 }
  // Find nearest open cell to bottom-right
  if (walls.has(`${exit.x},${exit.y}`)) {
    for (let d = 1; d < Math.max(width, height); d++) {
      for (let dx = 0; dx <= d; dx++) {
        for (let dy = 0; dy <= d - dx; dy++) {
          const candidates = [
            { x: width - 1 - dx, y: height - 1 - dy },
            { x: width - 1 - dy, y: height - 1 - dx },
          ]
          for (const c of candidates) {
            if (c.x >= 0 && c.y >= 0 && !walls.has(`${c.x},${c.y}`)) {
              exit = c
              break
            }
          }
        }
      }
      if (!walls.has(`${exit.x},${exit.y}`)) break
    }
  }

  return {
    width,
    height,
    start,
    exit,
    walls: Array.from(walls).map((key) => {
      const [x, y] = key.split(",").map(Number)
      return { x, y }
    }),
  }
}
