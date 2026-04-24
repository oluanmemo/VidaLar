import Image from "next/image";
import type { ReactNode } from "react";

import { Heading, type HeadingProps } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

type BackgroundImageConfig = {
  src: string;
  alt?: string;
  position?: string;
  opacity?: number;
  fadeFrom?: string;
};

type PageIntroProps = {
  actions?: ReactNode;
  aside?: ReactNode;
  backgroundImage?: BackgroundImageConfig;
  backdrop?: ReactNode;
  className?: string;
  compact?: boolean;
  description: ReactNode;
  descriptionClassName?: string;
  eyebrow: string;
  leadIn?: ReactNode;
  titleAccent?: HeadingProps["accent"];
  title: ReactNode;
  titleClassName?: string;
};

export function PageIntro({
  actions,
  aside,
  backgroundImage,
  backdrop,
  className,
  compact = false,
  description,
  descriptionClassName,
  eyebrow,
  leadIn,
  titleAccent,
  title,
  titleClassName,
}: PageIntroProps) {
  const paddingClasses = compact
    ? "pt-[calc(var(--header-offset)+1.3rem)] sm:pt-[calc(var(--header-offset)+1.45rem)] lg:pt-[calc(var(--header-offset)+0.8rem)]"
    : "pt-[calc(var(--header-offset)+1.45rem)] sm:pt-[calc(var(--header-offset)+1.6rem)] lg:pt-[calc(var(--header-offset)+1.35rem)]";

  const gridClasses = compact
    ? "grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.78fr)] lg:items-start lg:gap-9"
    : "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.78fr)] lg:items-start lg:gap-12";

  const fadeFrom = backgroundImage?.fadeFrom ?? "rgb(247 242 230)";
  const bgOpacity = backgroundImage?.opacity ?? 0.22;
  const bgPosition = backgroundImage?.position ?? "center";

  return (
    <div className={cn("relative", className)}>
      {backgroundImage ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 -z-0 w-screen -translate-x-1/2"
        >
          <div className="relative h-full w-full">
            <Image
              src={backgroundImage.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: bgPosition, opacity: bgOpacity }}
              priority={false}
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(90deg, ${fadeFrom} 0%, ${fadeFrom} 38%, rgb(247 242 230 / 0.55) 68%, rgb(247 242 230 / 0) 100%)`,
              }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-24"
              style={{
                background: `linear-gradient(180deg, rgb(247 242 230 / 0) 0%, ${fadeFrom} 100%)`,
              }}
            />
          </div>
        </div>
      ) : null}

      {backdrop ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-0"
        >
          {backdrop}
        </div>
      ) : null}

      <div
        className={cn(
          "relative z-10 w-full",
          paddingClasses,
        )}
      >
        {leadIn ? (
          <div
            className={cn(
              "reveal-up",
              compact ? "mb-4 sm:mb-5" : "mb-5 sm:mb-6",
            )}
          >
            {leadIn}
          </div>
        ) : null}

        <div className={gridClasses}>
          <div
            className={cn(
              "min-w-0",
              compact ? "space-y-4 sm:space-y-5" : "space-y-5 sm:space-y-6",
            )}
          >
            <div
              className={cn(
                "reveal-up",
                compact ? "space-y-4 sm:space-y-5" : "space-y-5 sm:space-y-6",
              )}
            >
              <Heading
                level="h1"
                eyebrow={eyebrow}
                accent={titleAccent}
                className={cn(
                  compact
                    ? "max-w-full text-[2.25rem] leading-[1] sm:max-w-[12.5ch] sm:text-[clamp(2.65rem,6.4vw,4.45rem)] lg:max-w-[14.5ch] xl:max-w-[15.5ch]"
                    : "max-w-full text-[2.4rem] leading-[1.02] sm:max-w-[12.5ch] sm:text-[clamp(2.8rem,7vw,4.85rem)] lg:max-w-[15ch] xl:max-w-[16ch]",
                  titleClassName,
                )}
              >
                {title}
              </Heading>

              <Text
                tone="muted"
                size="lead"
                className={cn(
                  compact
                    ? "max-w-[38rem] text-[1rem] leading-[1.74]"
                    : "max-w-[40rem] text-[1.03rem] leading-[1.82]",
                  descriptionClassName,
                )}
              >
                {description}
              </Text>
            </div>

            {actions ? (
              <div
                className={cn(
                  "reveal-up-delay flex flex-col sm:flex-row sm:flex-wrap",
                  compact ? "gap-2.5" : "gap-3",
                )}
              >
                {actions}
              </div>
            ) : null}
          </div>

          {aside ? (
            <div
              className={cn(
                "reveal-up-delay min-w-0 border-t border-line/90 lg:border-l lg:border-t-0 lg:pt-0",
                compact
                  ? "pt-5 sm:pt-6 lg:pl-6"
                  : "pt-7 sm:pt-8 lg:pl-8",
              )}
            >
              <div className={cn(compact ? "space-y-3.5" : "space-y-4")}>
                {aside}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
