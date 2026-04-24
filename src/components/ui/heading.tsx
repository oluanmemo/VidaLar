import { createElement, type HTMLAttributes, type ReactNode } from "react";

import { cn } from "@/lib/utils";

const levelClasses = {
  h1: "font-sans text-[length:var(--font-size-h1)] leading-[var(--line-height-h1)] font-bold tracking-[-0.045em]",
  h2: "font-sans text-[length:var(--font-size-h2)] leading-[var(--line-height-h2)] font-bold tracking-[-0.035em]",
  h3: "font-sans text-[length:var(--font-size-h3)] leading-[var(--line-height-h3)] font-semibold tracking-[-0.02em]",
  h4: "font-sans text-[length:var(--font-size-h4)] leading-[var(--line-height-h4)] font-semibold tracking-[-0.012em]",
} as const;

const alignClasses = {
  center: "text-center",
  left: "text-left",
  right: "text-right",
} as const;

const accentLineClassName =
  "h-12 w-px justify-self-start rounded-full bg-[linear-gradient(180deg,rgba(35,123,137,0.92)_0%,rgba(35,123,137,0.18)_100%)] sm:h-full sm:min-h-16";

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  accent?: "line" | "none";
  align?: keyof typeof alignClasses;
  children: ReactNode;
  className?: string;
  eyebrow?: ReactNode;
  eyebrowClassName?: string;
  level: keyof typeof levelClasses;
  numeral?: string;
  numeralTone?: "default" | "light";
};

export function Heading({
  accent = "none",
  align = "left",
  children,
  className,
  eyebrow,
  eyebrowClassName,
  level,
  numeral,
  numeralTone = "default",
  ...props
}: HeadingProps) {
  const numeralColor =
    numeralTone === "light"
      ? "text-[rgb(240_234_220_/_0.7)]"
      : "text-brand/80";
  const content = (
    <div className={cn("space-y-2.5", alignClasses[align])}>
      {numeral ? (
        <p
          aria-hidden="true"
          className={cn(
            "serif-numeral text-[1.45rem] font-medium leading-none tracking-wider md:text-[1.75rem]",
            numeralColor,
          )}
        >
          {numeral}
        </p>
      ) : null}
      {eyebrow ? (
        <p className={cn("font-sans text-[length:var(--font-size-eyebrow)] leading-[var(--line-height-eyebrow)] tracking-[var(--tracking-eyebrow)] uppercase", eyebrowClassName || "text-brand/82")}>
          {eyebrow}
        </p>
      ) : null}
      {createElement(
        level,
        {
          className: cn(
            levelClasses[level],
            "break-words text-balance text-copy",
            className,
          ),
          ...props,
        },
        children,
      )}
    </div>
  );

  if (accent === "line" && align === "left") {
    return (
      <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-5">
        <span aria-hidden="true" className={accentLineClassName} />
        {content}
      </div>
    );
  }

  return content;
}
