import { merge, ParentProps } from "solid-js";
import { GridProps, SpaceToken } from "./Grid.types";
import { dynamic } from "@solidjs/web";
import "./Grid.scss";

const defaults: Partial<GridProps> = {
  as: "div",
  cols: 1,
  gap: 4,
  align: "stretch",
};

export function Grid(props: ParentProps<GridProps>) {
  const merged = merge(defaults, props);

  const Root = dynamic(() => merged.as);

  function resolveSpace(val?: SpaceToken): string | undefined {
    if (val === undefined) return;
    return typeof val === "number"
      ? val === 0
        ? "0px"
        : `var(--space-${val})`
      : val;
  }

  const templateColumns = () => {
    if (merged.minColWidth) {
      return `repeat(auto-fit, minmax(min(100%, ${merged.minColWidth}), 1fr))`;
    }
    return typeof merged.cols === "number"
      ? `repeat(${merged.cols}, minmax(0, 1fr))`
      : merged.cols;
  };

  const styles: () => Partial<CSSStyleProperties> = () => ({
    gridTemplateColumns: templateColumns(),
    gap: resolveSpace(merged.gap),
    rowGap: resolveSpace(merged.rowGap),
    colGap: resolveSpace(merged.colGap),
    alignItems: merged.align,
  });

  return (
    <Root class="v-grid" style={styles()}>
      {merged.children}
    </Root>
  );
}
