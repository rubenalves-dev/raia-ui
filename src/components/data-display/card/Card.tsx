import { merge, ParentProps, Show } from "solid-js";
import {
  CardBodyProps,
  CardFooterProps,
  CardHeaderProps,
  CardProps,
} from "./Card.types";
import "./Card.scss";

const defaults: Partial<CardProps> = {
  variant: "default",
  padding: "md",
};

function Root(props: CardProps) {
  const merged = merge(defaults, props);

  const classes = () => [
    "v-card",
    `v-card--${merged.variant}`,
    `v-card--padding-${merged.padding}`,
    {
      "v-card--interactive": merged.interactive,
    },
  ];

  return <div class={classes()}>{merged.children}</div>;
}

function Header(props: ParentProps<CardHeaderProps>) {
  return (
    <header class="v-card__header">
      <div class="v-card__headings">
        <Show when={props.title}>
          <h3 class="v-card__title">{props.title}</h3>
        </Show>
        <Show when={props.description}>
          <h3 class="v-card__description">{props.description}</h3>
        </Show>
        {props.children}
      </div>
    </header>
  );
}

function Body(props: CardBodyProps) {
  return <div class="v-card__body">{props.children}</div>;
}

function Footer(props: CardFooterProps) {
  return <footer class="v-card__footer">{props.children}</footer>;
}

export const Card = { Root, Header, Body, Footer };
