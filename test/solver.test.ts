import { describe, it, expect } from "vitest"
import { solveMaze } from "../src/solver.js"
import { Maze, generateMaze } from "../src/maze.js"
import type { MazeData } from "../src/types.js"

// Import maze data
import level1 from "../mazes/level1.json"
import level2 from "../mazes/level2.json"
import level3 from "../mazes/level3.json"

// Step baselines for efficiency scoring
const STEP_BASELINES = {
  level1: 50,
  level2: 150,
  level3: 400,
}

describe("Maze Solver", () => {
  describe("Correctness Tests", () => {
    it("should escape Level 1 maze (10x10)", () => {
      const maze = new Maze(level1 as MazeData)

      // Run the solver
      solveMaze(maze)

      // Verify reached exit
      expect(maze.isAtExit()).toBe(true)

      const steps = maze.getStepCount()
      console.log(`Level 1: Escaped in ${steps} steps (baseline: ${STEP_BASELINES.level1})`)
    })

    it("should escape Level 2 maze (20x20)", () => {
      const maze = new Maze(level2 as MazeData)

      // Run the solver
      solveMaze(maze)

      // Verify reached exit
      expect(maze.isAtExit()).toBe(true)

      const steps = maze.getStepCount()
      console.log(`Level 2: Escaped in ${steps} steps (baseline: ${STEP_BASELINES.level2})`)
    })

    it("should escape Level 3 maze (30x30)", () => {
      const maze = new Maze(level3 as MazeData)

      // Run the solver
      solveMaze(maze)

      // Verify reached exit
      expect(maze.isAtExit()).toBe(true)

      const steps = maze.getStepCount()
      console.log(`Level 3: Escaped in ${steps} steps (baseline: ${STEP_BASELINES.level3})`)
    })
  })

  describe("Efficiency Tests", () => {
    it("should escape Level 3 efficiently (bonus points)", () => {
      const maze = new Maze(level3 as MazeData)

      // Run the solver
      solveMaze(maze)

      // Verify reached exit
      expect(maze.isAtExit()).toBe(true)

      const steps = maze.getStepCount()
      const efficiency = STEP_BASELINES.level3 / steps

      console.log(`Level 3 Efficiency: ${(efficiency * 100).toFixed(1)}%`)
      console.log(`  Steps: ${steps} / Baseline: ${STEP_BASELINES.level3}`)

      // Bonus: Alert if solution is very efficient
      if (efficiency >= 2.0) {
        console.log("  🏆 EXCELLENT: 2x+ efficiency!")
      } else if (efficiency >= 1.5) {
        console.log("  🥈 GREAT: 1.5x+ efficiency!")
      } else if (efficiency >= 1.0) {
        console.log("  ✅ GOOD: Met baseline")
      } else {
        console.log("  ⚠️ Room for improvement")
      }
    })
  })

  describe("Robustness Tests", () => {
    it("should handle randomly generated mazes", () => {
      // Generate 3 random mazes of different sizes
      const sizes = [15, 20, 25]

      for (const size of sizes) {
        const mazeData = generateMaze(size, size)
        const maze = new Maze(mazeData)

        // Run the solver
        solveMaze(maze)

        // Verify reached exit
        expect(maze.isAtExit()).toBe(true)

        console.log(`Random ${size}x${size}: Escaped in ${maze.getStepCount()} steps`)
      }
    })
  })
})

describe("Scoring Summary", () => {
  it("calculates total score", () => {
    // Run all levels and calculate combined score
    const results: { level: string; steps: number; baseline: number; score: number }[] = []

    // Level 1
    const maze1 = new Maze(level1 as MazeData)
    solveMaze(maze1)
    expect(maze1.isAtExit()).toBe(true)
    const score1 = Math.min(2.0, STEP_BASELINES.level1 / maze1.getStepCount())
    results.push({ level: "1", steps: maze1.getStepCount(), baseline: STEP_BASELINES.level1, score: score1 })

    // Level 2
    const maze2 = new Maze(level2 as MazeData)
    solveMaze(maze2)
    expect(maze2.isAtExit()).toBe(true)
    const score2 = Math.min(2.0, STEP_BASELINES.level2 / maze2.getStepCount())
    results.push({ level: "2", steps: maze2.getStepCount(), baseline: STEP_BASELINES.level2, score: score2 })

    // Level 3
    const maze3 = new Maze(level3 as MazeData)
    solveMaze(maze3)
    expect(maze3.isAtExit()).toBe(true)
    const score3 = Math.min(2.0, STEP_BASELINES.level3 / maze3.getStepCount())
    results.push({ level: "3", steps: maze3.getStepCount(), baseline: STEP_BASELINES.level3, score: score3 })

    // Calculate total
    const totalScore = results.reduce((sum, r) => sum + r.score, 0) / results.length

    console.log("\n=== SCORING SUMMARY ===")
    console.log("Level | Steps | Baseline | Score")
    console.log("------+-------+----------+------")
    for (const r of results) {
      console.log(`  ${r.level}   |  ${r.steps.toString().padStart(3)}  |   ${r.baseline.toString().padStart(3)}    | ${r.score.toFixed(2)}`)
    }
    console.log("------+-------+----------+------")
    console.log(`TOTAL EFFICIENCY SCORE: ${(totalScore * 100).toFixed(1)}%`)
    console.log(`FINAL GRADE: ${(60 + totalScore * 40).toFixed(1)}/100`)
    console.log("========================\n")
  })
})
