export type SpaceToken =
  0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | (string & {});

export interface GridProps {
  as?: string;
  /** Fixed number of equal columns (e.g. 2, 4, 5) or custom grid-template-columns string */
  cols?: number | string;
  /** Responsive auto-fit minimum column width (overrides `cols` when set, e.g. "240px") */
  minColWidth?: string;
  gap?: SpaceToken;
  rowGap?: SpaceToken;
  colGap?: SpaceToken;
  align?: "start" | "center" | "end" | "stretch";
}
