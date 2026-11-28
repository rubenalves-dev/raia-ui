import {
  createEffect,
  createMemo,
  createSignal,
  Match,
  merge,
  Switch,
} from "solid-js";
import "./Avatar.scss";
import { AVATAR_SIZES, AvatarProps } from "./Avatar.types";
import { Icon } from "../../primitives";

const defaults: Partial<AvatarProps> = {
  size: "md",
  shape: "square",
};

export function Avatar(props: AvatarProps) {
  const merged = merge(defaults, props);

  const [hasImgError, setHasImgError] = createSignal(false);

  createEffect(
    () => merged.src,
    () => {
      setHasImgError(false);
    },
  );

  const pixelSize = () =>
    typeof merged.size === "number"
      ? merged.size
      : AVATAR_SIZES[merged.size || "md"];

  const initials = createMemo(() => {
    if (merged.initials) return merged.initials.slice(0, 2).toUpperCase();
    if (!merged.name) return "";
    const parts = merged.name.trim().split(/\s+/);
    const first = parts[0];
    const last = parts[parts.length - 1];
    if (parts.length === 1 && first) return first.slice(0, 2).toUpperCase();
    if (first && last) return `${first[0] ?? ""}${last[0] ?? ""}`.toUpperCase();
    return "";
  });

  const showImage = createMemo(() => Boolean(merged.src) && !hasImgError());
  const classes = () => ["v-avatar", `v-avatar--${merged.shape}`];

  return (
    <span
      class={classes()}
      style={{
        "--avatar-size": `${pixelSize()}px`,
        "--avatar-font": `${Math.max(10, Math.round(pixelSize() * 0.38))}px`,
      }}
      aria-label={merged.alt || merged.name || "Avatar"}
    >
      <Switch
        fallback={<Icon name="user" size={Math.round(pixelSize() * 0.5)} />}
      >
        <Match when={showImage()}>
          <img
            src={merged.src ?? ""}
            alt={merged.alt || merged.name}
            class="v-avatar__img"
            onError={() => setHasImgError(true)}
          />
        </Match>
        <Match when={initials()}>
          <span class="v-avatar__initials">{initials()}</span>
        </Match>
      </Switch>
    </span>
  );
}
