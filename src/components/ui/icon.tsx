import type { LucideIcon, LucideProps } from "lucide-react";

import { cn } from "@/lib/utils";

const iconSizeClasses = {
  sm: "h-4 w-4",
  md: "h-[1.125rem] w-[1.125rem]",
  lg: "h-5 w-5",
} as const;

const defaultStrokeWidths = {
  sm: 1.95,
  md: 1.85,
  lg: 1.8,
} as const;

export type AppIconProps = Omit<LucideProps, "size" | "strokeWidth"> & {
  decorative?: boolean;
  icon: LucideIcon;
  size?: keyof typeof iconSizeClasses;
  strokeWidth?: number;
};

export function AppIcon({
  className,
  decorative = true,
  icon: Icon,
  size = "md",
  strokeWidth = defaultStrokeWidths[size],
  ...props
}: AppIconProps) {
  return (
    <Icon
      aria-hidden={decorative ? true : undefined}
      className={cn("shrink-0", iconSizeClasses[size], className)}
      focusable={decorative ? "false" : undefined}
      strokeWidth={strokeWidth}
      {...props}
    />
  );
}
