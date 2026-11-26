// Each tile starts at a grid column and row and spans the given width and height.
const blocks = [
  [1, 2, 2, 1, 'ink'], [2, 5, 1, 2, 'violet'], [3, 1, 1, 1, 'blue'],
  [3, 4, 2, 1, 'ink'], [3, 8, 1, 1, 'blue'], [4, 6, 2, 1, 'ink'],
  [5, 2, 1, 2, 'violet'], [5, 5, 1, 1, 'blue'], [6, 1, 2, 1, 'ink'],
  [6, 3, 2, 2, 'violet'], [6, 7, 1, 2, 'ink'], [7, 5, 2, 1, 'ink'],
  [8, 2, 1, 1, 'blue'], [8, 6, 1, 1, 'violet'], [8, 8, 2, 1, 'ink'],
  [9, 2, 2, 2, 'blue'], [9, 5, 2, 2, 'violet'], [10, 1, 2, 1, 'ink'],
  [10, 7, 2, 1, 'blue'], [11, 3, 2, 1, 'ink'], [11, 6, 1, 1, 'blue'],
  [12, 2, 1, 1, 'violet'], [12, 4, 1, 2, 'blue'], [12, 7, 2, 2, 'ink'],
  [13, 1, 2, 1, 'ink'], [13, 3, 1, 1, 'blue'], [13, 5, 2, 2, 'violet'],
  [14, 2, 1, 2, 'ink'], [14, 8, 1, 1, 'blue'],
] as const

export default function BlockField({ className }: { className: string }) {
  return (
    <div className={`block-field ${className}`} aria-hidden="true">
      {blocks.map(([column, row, width, height, tone]) => (
        <span
          key={`${column}-${row}`}
          className={`block-tile block-tile--${tone}`}
          style={{
            gridColumn: `${column} / span ${width}`,
            gridRow: `${row} / span ${height}`,
          }}
        />
      ))}
    </div>
  )
}
