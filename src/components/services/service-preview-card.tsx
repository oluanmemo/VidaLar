import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { AppIcon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import type { Service } from "@/lib/services";
import { cn } from "@/lib/utils";

type ServicePreviewCardProps = {
  className?: string;
  ctaLabel?: string;
  featured?: boolean;
  imageAspect?: string;
  imageSizes?: string;
  service: Service;
};

export function ServicePreviewCard({
  className,
  ctaLabel,
  featured = false,
  imageAspect,
  imageSizes = "(min-width: 1024px) 28vw, 100vw",
  service,
}: ServicePreviewCardProps) {
  const resolvedCta = ctaLabel ?? (featured ? "Conhecer este serviço" : "Ver serviço");
  const nonFeaturedAspect = imageAspect ?? "aspect-[3/2]";
  return (
    <Card
      hoverable
      padding="md"
      className={cn(
        "group flex h-full min-w-0 flex-col overflow-hidden p-0",
        featured &&
          "border-line/90 lg:grid lg:grid-cols-[minmax(0,1.04fr)_minmax(320px,0.96fr)]",
        className,
      )}
    >
      {service.imageSrc ? (
        <div
          className={cn(
            "relative bg-panel-muted",
            featured
              ? "aspect-[5/4] lg:aspect-auto lg:min-h-full"
              : nonFeaturedAspect,
          )}
        >
          <Image
            src={service.imageSrc}
            alt={service.imageAlt ?? service.title}
            fill
            sizes={imageSizes}
            className={cn(
              "object-cover transition duration-500 ease-out group-hover:scale-[1.03]",
              featured ? "object-[56%_center]" : "object-[54%_center]",
            )}
          />
        </div>
      ) : null}

      <div
        className={cn(
          "flex h-full flex-col justify-between space-y-4 p-6 sm:p-7",
          featured && "lg:p-8",
        )}
      >
        <Text
          as="span"
          size="small"
          className="inline-flex w-fit items-center font-semibold uppercase tracking-[0.14em] text-brand/78"
        >
          {featured
            ? "Serviço em destaque"
            : service.category === "main"
              ? "Cuidado domiciliar"
              : "Atendimento complementar"}
        </Text>

        <div className="space-y-4">
          <Heading level={featured ? "h2" : "h3"}>{service.title}</Heading>
          <Text
            tone={featured ? "default" : "muted"}
            className="max-w-[36ch] flex-1"
          >
            {service.shortDescription}
          </Text>
        </div>

        <Link
          href={`/servicos/${service.slug}`}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-brand transition duration-300 ease-out hover:text-clinical focus-visible:ring-2 focus-visible:ring-brand/30"
        >
          {resolvedCta}
          <AppIcon
            icon={ArrowRight}
            size="sm"
            className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </Card>
  );
}
