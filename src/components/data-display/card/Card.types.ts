import { JSX } from "@solidjs/web/jsx-runtime";

export type CardVariant = "default" | "outlined" | "elevated" | "ghost";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps {
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;

  children: JSX.Element;
}

export interface CardHeaderProps {
  title?: string;
  description?: string;
}

export interface CardBodyProps {
  children: JSX.Element;
}

export interface CardFooterProps {
  children: JSX.Element;
}
