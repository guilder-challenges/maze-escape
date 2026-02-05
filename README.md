# Escape the Maze

A challenge to implement a maze-solving algorithm using a limited API that exposes only local information.

## The Challenge

You wake up in a maze. You can see only what's immediately around you. Find the exit.

**Your task:** Implement the `solveMaze` function in `src/solver.ts` that navigates through any maze to find the exit.

## Rules

1. You can only interact with the maze through the `MazeAPI` interface
2. You cannot see the whole maze - only available moves from your current position
3. Your solution must work on ANY valid maze (not just the test cases)
4. Efficiency matters - fewer steps = higher score

## API Reference

```typescript
interface MazeAPI {
  // Get your current position
  getPosition(): Position

  // Get available moves from current position (no walls)
  getAvailableMoves(): Direction[]

  // Move in a direction. Returns true if successful.
  move(direction: Direction): boolean

  // Check if you've reached the exit
  isAtExit(): boolean

  // Get total steps taken so far
  getStepCount(): number
}

type Direction = "up" | "down" | "left" | "right"
type Position = { x: number; y: number }
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Implement your solution in `src/solver.ts`:
   ```typescript
   export function solveMaze(api: MazeAPI): void {
     // Your implementation here
   }
   ```

3. Run the tests:
   ```bash
   npm test
   ```

4. Build for verification:
   ```bash
   npm run build
   ```

## Scoring

Your solution will be evaluated on:

1. **Correctness (60%)** - Must escape all test mazes
2. **Efficiency (40%)** - Fewer steps = higher score

Efficiency scoring:
- Level 1: Baseline 50 steps (10x10 maze)
- Level 2: Baseline 150 steps (20x20 maze)
- Level 3: Baseline 400 steps (30x30 maze)

Score multiplier: `baseline_steps / your_steps` (capped at 2.0)

## Hints

- Consider classic maze-solving algorithms
- Track where you've been to avoid loops
- The exit is always reachable from the start
- Think about graph traversal

Good luck, Builder!
