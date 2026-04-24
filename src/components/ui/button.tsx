import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";

import { cn } from "@/lib/utils";

const variantClasses = {
  ghost:
    "border-transparent bg-transparent text-copy before:bg-panel-muted/90 hover:text-brand hover:before:opacity-100",
  primary:
    "border-brand bg-brand text-brand-foreground shadow-[0_24px_50px_-30px_rgba(35,123,137,0.42)] before:bg-[linear-gradient(135deg,rgba(255,255,255,0.24),transparent_48%,rgba(17,74,84,0.18))] hover:border-brand hover:bg-[#1f6f7a] hover:shadow-card-strong hover:before:scale-[1.04]",
  secondary:
    "border-line/95 bg-panel text-copy shadow-[0_18px_42px_-34px_rgba(55,93,106,0.22)] before:bg-[linear-gradient(135deg,rgba(255,255,255,0.98),rgba(217,239,241,0.68))] hover:border-brand/32 hover:text-brand hover:before:opacity-100 hover:shadow-card",
  whatsapp:
    "border-brand bg-brand text-brand-foreground shadow-[0_24px_50px_-30px_rgba(35,123,137,0.42)] before:bg-[linear-gradient(135deg,rgba(255,255,255,0.22),transparent_50%,rgba(17,74,84,0.2))] hover:border-brand hover:bg-[#1f6f7a] hover:shadow-card-strong hover:before:scale-[1.04]",
} as const;

const sizeClasses = {
  lg: "min-h-14 gap-2.5 px-6 py-3.5 text-base sm:px-7",
  md: "min-h-12 gap-2 px-5 py-3 text-sm sm:px-6",
} as const;

type BaseButtonProps = {
  children: ReactNode;
  className?: string;
  size?: keyof typeof sizeClasses;
  variant?: keyof typeof variantClasses;
};

type LinkButtonProps = BaseButtonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "href"> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "href"> & {
    href: string;
  };

type NativeButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const baseClasses =
  "relative isolate inline-flex max-w-full shrink-0 items-center justify-center overflow-hidden rounded-full border text-center font-medium leading-[1.2] tracking-[-0.01em] text-wrap-pretty transition-[transform,color,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] before:absolute before:inset-0 before:-z-10 before:content-[''] before:transition-[transform,opacity,background-color] before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:ring-2 focus-visible:ring-brand/30 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-60";

function mergeRel(...values: Array<string | undefined>) {
  return Array.from(
    new Set(
      values
        .flatMap((value) => value?.split(/\s+/) ?? [])
        .filter(Boolean),
    ),
  ).join(" ");
}

function LinkButton({
  children,
  className,
  href,
  rel,
  size = "md",
  target,
  variant = "primary",
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      href={href}
      rel={target === "_blank" ? mergeRel(rel, "noopener", "noreferrer") : rel}
      target={target}
      {...props}
    >
      {children}
    </Link>
  );
}

function NativeButton({
  children,
  className,
  size = "md",
  type = "button",
  variant = "primary",
  ...props
}: NativeButtonProps) {
  return (
    <button
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}

export function Button(props: ButtonProps) {
  if ("href" in props && props.href) {
    return <LinkButton {...(props as LinkButtonProps)} />;
  }

  return <NativeButton {...(props as NativeButtonProps)} />;
}
