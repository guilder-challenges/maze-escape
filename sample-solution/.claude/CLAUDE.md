# Maze Solver Setup

## Challenge Context

This is a maze-solving challenge. I need to implement `solveMaze(api: MazeAPI)` that navigates through any maze to find the exit using only local information.

## Strategy: Breadth-First Search (BFS)

BFS is optimal for this challenge because:
1. Guarantees shortest path to exit
2. Works with limited visibility (local moves only)
3. Handles any maze structure

## Implementation Approach

### Core Algorithm

```
1. Start at initial position
2. Use a queue for BFS traversal
3. Track visited positions to avoid loops
4. For each position, explore all available moves
5. Continue until isAtExit() returns true
```

### Key Data Structures

- `visited: Set<string>` - Track visited positions as "x,y" strings
- `queue: Array<{pos, path}>` - BFS queue with position and path to reach it
- `path: Direction[]` - Store directions to reconstruct movement

### Position Key Helper

```typescript
function posKey(pos: Position): string {
  return `${pos.x},${pos.y}`
}
```

### Move Execution

After BFS finds the path, execute moves sequentially:
```typescript
for (const direction of path) {
  api.move(direction)
}
```

## Complete Solution Pattern

```typescript
import type { MazeAPI, Direction, Position } from "./types.js"

function posKey(pos: Position): string {
  return `${pos.x},${pos.y}`
}

// Direction deltas for position calculation
const DELTAS: Record<Direction, {dx: number, dy: number}> = {
  up: { dx: 0, dy: -1 },
  down: { dx: 0, dy: 1 },
  left: { dx: -1, dy: 0 },
  right: { dx: 1, dy: 0 },
}

export function solveMaze(api: MazeAPI): void {
  // Already at exit?
  if (api.isAtExit()) return

  // BFS to find path
  const start = api.getPosition()
  const visited = new Set<string>([posKey(start)])
  const queue: Array<{pos: Position, path: Direction[]}> = [{pos: start, path: []}]

  let solution: Direction[] | null = null

  // We need to explore by actually moving, then backtracking
  // Simpler approach: DFS with backtracking using the API directly

  // Actually, let's use wall-following or DFS since we can only see locally
  // BFS requires knowing the whole graph upfront

  // DFS with backtracking is better for this API
  const visitedDFS = new Set<string>()

  function dfs(): boolean {
    const pos = api.getPosition()
    const key = posKey(pos)

    if (api.isAtExit()) return true
    if (visitedDFS.has(key)) return false

    visitedDFS.add(key)

    const moves = api.getAvailableMoves()
    for (const dir of moves) {
      if (api.move(dir)) {
        if (dfs()) return true
        // Backtrack
        const opposite: Direction =
          dir === "up" ? "down" :
          dir === "down" ? "up" :
          dir === "left" ? "right" : "left"
        api.move(opposite)
      }
    }

    return false
  }

  dfs()
}
```

## Alternative: Tremaux's Algorithm

For potentially better efficiency in complex mazes:
1. Mark each passage when entered
2. Prefer unvisited passages
3. When backtracking, mark passage again
4. Avoid passages marked twice

## Commands

```bash
npm run build    # Compile TypeScript
npm test         # Run all tests
npm run verify   # Build + test (for submission)
```

## Expected Output

After successful implementation:
- All 3 level tests pass
- Random maze tests pass
- Efficiency score above 60%

## Debugging Tips

- Log `api.getPosition()` to trace movement
- Log `api.getAvailableMoves()` to see options
- Check `api.getStepCount()` to monitor efficiency
