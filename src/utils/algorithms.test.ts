import { describe, expect, it } from 'vitest'
import { createGrid } from './grid-helpers'
import { aStar, bfs, dfs, dijkstra } from './pathfinding'
import { bubbleSort, heapSort, insertionSort, mergeSort, quickSort, type SortAnimation } from './sorting'

function gridWithWall() {
  const grid = createGrid(5, 5)
  // Vertical wall in column 2 with a gap at the bottom row.
  for (let row = 0; row < 4; row++) grid[row][2].isWall = true
  return grid
}

describe.each([
  ['dijkstra', dijkstra],
  ['aStar', aStar],
  ['bfs', bfs],
] as const)('%s', (_name, run) => {
  it('finds a shortest path around a wall', () => {
    const grid = gridWithWall()
    const { shortestPath } = run(grid, grid[0][0], grid[0][4])
    // Down to the gap (4), across (4), back up (4) = 12 steps, 13 cells.
    expect(shortestPath).toHaveLength(13)
    expect(shortestPath[0]).toBe(grid[0][0])
    expect(shortestPath.at(-1)).toBe(grid[0][4])
    expect(shortestPath.some((c) => c.isWall)).toBe(false)
  })

  it('returns no path when the target is walled off', () => {
    const grid = createGrid(3, 3)
    grid[0][1].isWall = true
    grid[1][0].isWall = true
    expect(run(grid, grid[2][2], grid[0][0]).shortestPath).toEqual([])
  })
})

it('dfs still reaches the target (path need not be shortest)', () => {
  const grid = gridWithWall()
  const { shortestPath } = dfs(grid, grid[0][0], grid[0][4])
  expect(shortestPath.at(-1)).toBe(grid[0][4])
  expect(shortestPath.length).toBeGreaterThanOrEqual(13)
})

function replay(input: number[], anims: SortAnimation[]): number[] {
  const arr = [...input]
  for (const a of anims) {
    if (a.type === 'swap') [arr[a.indices[0]], arr[a.indices[1]]] = [arr[a.indices[1]], arr[a.indices[0]]]
    if (a.type === 'overwrite') arr[a.index] = a.value
  }
  return arr
}

describe.each([
  ['bubbleSort', bubbleSort],
  ['insertionSort', insertionSort],
  ['mergeSort', mergeSort],
  ['quickSort', quickSort],
  ['heapSort', heapSort],
] as const)('%s animations', (_name, sort) => {
  it.each([
    { input: [5, 2, 9, 1, 7, 2] },
    { input: [3, 3, 3] },
    { input: [9, 8, 7, 6, 5, 4, 3, 2, 1] },
    { input: [42] },
    { input: [] as number[] },
  ])('replaying the animations sorts $input without mutating it', ({ input }) => {
    const copy = [...input]
    expect(replay(input, sort(input))).toEqual([...input].sort((a, b) => a - b))
    expect(input).toEqual(copy)
  })
})
