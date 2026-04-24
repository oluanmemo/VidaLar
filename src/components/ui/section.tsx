import { createElement, type HTMLAttributes, type ReactNode } from "react";

import { Container, type ContainerProps } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type SectionTag = ContainerProps["as"];

const toneClasses = {
  accent: "bg-[rgb(238_243_243_/_0.92)]",
  bone: "bg-canvas",
  boneSoft: "bg-panel",
  default: "bg-canvas",
  ink: "bg-ink text-[rgb(240_234_220_/_0.92)]",
  muted: "bg-panel",
  transparent: "bg-transparent",
} as const;

const spacingClasses = {
  compact: "py-[var(--spacing-section-sm)] md:py-[var(--spacing-section-sm)]",
  lg: "py-[var(--spacing-section-lg)] md:py-[var(--spacing-section-xl)]",
  md: "py-[var(--spacing-section-md)] md:py-[var(--spacing-section-lg)]",
  sm: "py-[var(--spacing-section-sm)] md:py-[var(--spacing-section-md)]",
} as const;

export type SectionProps = HTMLAttributes<HTMLElement> & {
  as?: SectionTag;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  containerSize?: ContainerProps["size"];
  spacing?: keyof typeof spacingClasses;
  tone?: keyof typeof toneClasses;
};

export function Section({
  as = "section",
  children,
  className,
  containerClassName,
  containerSize = "xl",
  spacing = "md",
  tone = "default",
  ...props
}: SectionProps) {
  return createElement(
    as ?? "section",
    {
      className: cn(
        "relative overflow-hidden",
        toneClasses[tone],
        spacingClasses[spacing],
        className,
      ),
      ...props,
    },
    <Container className={containerClassName} size={containerSize}>
      {children}
    </Container>,
  );
}
