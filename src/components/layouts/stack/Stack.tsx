import { merge, ParentProps } from "solid-js";
import { ALIGN_MAP, JUSTIFY_MAP, StackProps } from "./Stack.types";
import { dynamic } from "@solidjs/web";

const defaults: Partial<StackProps> = {
  as: "div",
  direction: "row",
  gap: 4,
  align: "stretch",
  justify: "start",
  wrap: false,
  inline: false,
};

export function Stack(props: ParentProps<StackProps>) {
  const merged = merge(defaults, props);

  const Root = dynamic(() => merged.as);

  const resolvedGap = () =>
    typeof merged.gap === "number"
      ? merged.gap === 0
        ? "0px"
        : `var(--space-${merged.gap})`
      : merged.gap;

  const styles: () => Partial<CSSStyleProperties> = () => ({
    display: merged.inline ? "inline-flex" : "flex",
    flexDirection: merged.direction,
    gap: resolvedGap(),
    alignItems: ALIGN_MAP[merged.align ?? "stretch"],
    justifyContent: JUSTIFY_MAP[merged.justify ?? "start"],
    flexWrap: merged.wrap ? ("wrap" as const) : ("nowrap" as const),
  });

  return (
    <Root class="v-stack" style={styles()}>
      {merged.children}
    </Root>
  );
}
