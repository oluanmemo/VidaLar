import { createElement, type HTMLAttributes, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type TextTag =
  | "div"
  | "em"
  | "li"
  | "p"
  | "small"
  | "span"
  | "strong";

const sizeClasses = {
  body: "text-[length:var(--font-size-body)] leading-[var(--line-height-body)]",
  lead: "text-[length:var(--font-size-lead)] leading-[var(--line-height-lead)]",
  small: "text-[length:var(--font-size-small)] leading-[var(--line-height-small)]",
} as const;

const toneClasses = {
  default: "text-copy",
  muted: "text-copy-muted",
  soft: "text-brand",
} as const;

export type TextProps = HTMLAttributes<HTMLElement> & {
  as?: TextTag;
  children: ReactNode;
  className?: string;
  size?: keyof typeof sizeClasses;
  tone?: keyof typeof toneClasses;
};

export function Text({
  as = "p",
  children,
  className,
  size = "body",
  tone = "default",
  ...props
}: TextProps) {
  return createElement(
    as,
    {
      className: cn(
        "break-words font-sans tracking-[-0.005em] text-wrap-pretty",
        sizeClasses[size],
        toneClasses[tone],
        className
      ),
      ...props,
    },
    children
  );
}
