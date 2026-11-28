export const AVATAR_SIZES = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 48,
  xl: 64,
} as const;

export type AvatarSize = keyof typeof AVATAR_SIZES | number;
export type AvatarShape = "circle" | "square";

export interface AvatarProps {
  src?: string | null;
  alt?: string;
  name?: string;
  initials?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
}
