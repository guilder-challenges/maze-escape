/**
 * Test the reference implementation to verify it works
 * This is NOT part of the challenge - just for validation
 */

import { describe, it, expect } from "vitest"
import { solveMazeReference } from "../sample-solution/solver-reference.js"
import { Maze, generateMaze } from "../src/maze.js"
import type { MazeData } from "../src/types.js"

import level1 from "../mazes/level1.json"
import level2 from "../mazes/level2.json"
import level3 from "../mazes/level3.json"

describe("Reference Implementation Validation", () => {
  it("solves Level 1", () => {
    const maze = new Maze(level1 as MazeData)
    solveMazeReference(maze)
    expect(maze.isAtExit()).toBe(true)
    console.log(`Level 1: ${maze.getStepCount()} steps`)
  })

  it("solves Level 2", () => {
    const maze = new Maze(level2 as MazeData)
    solveMazeReference(maze)
    expect(maze.isAtExit()).toBe(true)
    console.log(`Level 2: ${maze.getStepCount()} steps`)
  })

  it("solves Level 3", () => {
    const maze = new Maze(level3 as MazeData)
    solveMazeReference(maze)
    expect(maze.isAtExit()).toBe(true)
    console.log(`Level 3: ${maze.getStepCount()} steps`)
  })

  it("solves random mazes", () => {
    for (const size of [15, 20, 25]) {
      const mazeData = generateMaze(size, size)
      const maze = new Maze(mazeData)
      solveMazeReference(maze)
      expect(maze.isAtExit()).toBe(true)
      console.log(`Random ${size}x${size}: ${maze.getStepCount()} steps`)
    }
  })
})
