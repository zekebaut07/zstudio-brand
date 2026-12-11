import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// The studio's mark at rest: the Z on a four-by-four grid inside a small
// square with a faint fill (5%), a hairline (12%) and small corners (rx
// 2.75), tiles 0.25 apart. Drawn in the text's own color, so it sits on
// light pages, dark sign-ins and glass panels alike. The animated mark
// comes in a later version.
const Z_ROWS = ["####", "..#.", ".#..", "####"];
/** The Z's filled cells, as [column, row]. */
export const zCells = Z_ROWS.flatMap((row, y) => [...row].flatMap((mark, x) => (mark === "#" ? [[x, y]] : [])));
/** The tile's drawing numbers, in its 24-unit square. */
export const tileGeometry = {
    size: 24,
    radius: 2.75,
    fill: 0.05,
    hairline: 0.12,
    inset: 6,
    cell: 3,
    gap: 0.25,
};
export function StudioTile({ className }) {
    const { size, radius, fill, hairline, inset, cell, gap } = tileGeometry;
    return (_jsxs("svg", { viewBox: `0 0 ${size} ${size}`, "aria-hidden": "true", focusable: "false", "data-studio-tile": "", className: className, children: [_jsx("rect", { x: "0.5", y: "0.5", width: size - 1, height: size - 1, rx: radius, fill: "currentColor", fillOpacity: fill, stroke: "currentColor", strokeOpacity: hairline, strokeWidth: "1" }), zCells.map(([x, y]) => (_jsx("rect", { x: inset + x * cell + gap / 2, y: inset + y * cell + gap / 2, width: cell - gap, height: cell - gap, fill: "currentColor" }, `${x}-${y}`)))] }));
}
