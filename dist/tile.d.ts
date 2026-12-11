/** The Z's filled cells, as [column, row]. */
export declare const zCells: ReadonlyArray<readonly [number, number]>;
/** The tile's drawing numbers, in its 24-unit square. */
export declare const tileGeometry: {
    readonly size: 24;
    readonly radius: 2.75;
    readonly fill: 0.05;
    readonly hairline: 0.12;
    readonly inset: 6;
    readonly cell: 3;
    readonly gap: 0.25;
};
export declare function StudioTile({ className }: {
    className?: string;
}): import("react").JSX.Element;
