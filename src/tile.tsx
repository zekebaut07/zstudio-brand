// The studio's mark at rest: the Z on a four-by-four grid inside a small
// square with a faint fill (5%), a hairline (12%) and small corners (rx
// 2.75), tiles 0.25 apart. Drawn in the text's own color, so it sits on
// light pages, dark sign-ins and glass panels alike. The animated mark
// comes in a later version.

const Z_ROWS = ["####", "..#.", ".#..", "####"] as const;

/** The Z's filled cells, as [column, row]. */
export const zCells: ReadonlyArray<readonly [number, number]> = Z_ROWS.flatMap((row, y) =>
  [...row].flatMap((mark, x) => (mark === "#" ? [[x, y] as const] : [])),
);

/** The tile's drawing numbers, in its 24-unit square. */
export const tileGeometry = {
  size: 24,
  radius: 2.75,
  fill: 0.05,
  hairline: 0.12,
  inset: 6,
  cell: 3,
  gap: 0.25,
} as const;

export function StudioTile({ className }: { className?: string }) {
  const { size, radius, fill, hairline, inset, cell, gap } = tileGeometry;
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden="true"
      focusable="false"
      data-studio-tile=""
      className={className}
    >
      <rect
        x="0.5"
        y="0.5"
        width={size - 1}
        height={size - 1}
        rx={radius}
        fill="currentColor"
        fillOpacity={fill}
        stroke="currentColor"
        strokeOpacity={hairline}
        strokeWidth="1"
      />
      {zCells.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={inset + x * cell + gap / 2}
          y={inset + y * cell + gap / 2}
          width={cell - gap}
          height={cell - gap}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
