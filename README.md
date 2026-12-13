# algo-vis

![algo-vis screenshot](docs/screenshot.png)

<!-- Live demo: add the GitHub Pages link here once Pages is enabled and the deploy workflow has run. -->

I wanted to really *understand* pathfinding — not just know that Dijkstra works, but see why it fans out the way it does, and why A* is faster when you give it a good heuristic. So I built this.

Draw walls. Pick an algorithm. Watch it go.

## Pathfinding

All four run on an unweighted grid (every step costs 1).

| Algorithm | Shortest path |
|---|---|
| Dijkstra | ✓ |
| A* | ✓ (with admissible heuristic) |
| BFS | ✓ |
| DFS | ✗ |

A* uses Manhattan distance as its heuristic. It is not always faster than Dijkstra in the worst case, but in practice it explores significantly fewer nodes on open grids.

## Sorting

Merge Sort · Quick Sort · Heap Sort · Bubble Sort · Insertion Sort

Each bar represents one element. Comparisons light up orange, swaps turn red.

## Features

- Interactive grid — click/drag to draw walls
- Adjustable animation speed
- Sorting array size and speed sliders

## Run

```bash
npm install
npm run dev
```

## Known limitations

- The grid resets when you switch algorithms (intentional — avoids stale state)
- Mobile layout works but the grid is small; desktop is the intended experience
## Development

```bash
npm ci
npm test
npm run typecheck
npm run build
npm run preview
```

The repository is self-contained and does not require a workspace catalog or private packages.
