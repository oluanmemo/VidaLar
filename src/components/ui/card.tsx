import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

const paddingClasses = {
  lg: "p-8",
  md: "p-6",
} as const;

const toneClasses = {
  accent: "bg-panel",
  default: "bg-panel-elevated",
  muted: "bg-panel",
} as const;

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  padding?: keyof typeof paddingClasses;
  tone?: keyof typeof toneClasses;
};

export function Card({
  children,
  className,
  hoverable = false,
  padding = "lg",
  tone = "default",
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "relative min-w-0 overflow-hidden rounded-soft-lg border border-line/85 text-copy shadow-card transition duration-300 ease-out",
        toneClasses[tone],
        paddingClasses[padding],
        hoverable &&
          "lift-hover hover:border-brand/16 hover:shadow-card-strong",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
