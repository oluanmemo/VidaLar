import { createElement, type HTMLAttributes, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type ContainerTag =
  | "article"
  | "aside"
  | "div"
  | "footer"
  | "header"
  | "main"
  | "nav"
  | "section";

export const containerSizeClasses = {
  sm: "max-w-[var(--container-sm)]",
  md: "max-w-[var(--container-md)]",
  lg: "max-w-[var(--container-lg)]",
  xl: "max-w-[var(--container-xl)]",
} as const;

export type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: ContainerTag;
  children: ReactNode;
  className?: string;
  size?: keyof typeof containerSizeClasses;
};

export function Container({
  as = "div",
  children,
  className,
  size = "xl",
  ...props
}: ContainerProps) {
  return createElement(
    as,
    {
      className: cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-8",
        containerSizeClasses[size],
        className
      ),
      ...props,
    },
    children
  );
}
