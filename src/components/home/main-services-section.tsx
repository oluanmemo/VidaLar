import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { AppIcon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { mainServices } from "@/lib/services";

export function MainServicesSection() {
  const [featuredService, ...remainingMainServices] = mainServices;

  return (
    <Section
      id="servicos-principais"
      spacing="md"
      tone="bone"
      className="scroll-mt-[var(--header-offset)] lg:py-16"
    >
      <div className="flex flex-col gap-14 lg:gap-12">
        {/* Heading row */}
        <div className="max-w-[48rem] space-y-6 opacity-0 section-reveal">
          <Heading
            level="h2"
            eyebrow="Serviços principais"
            className="max-w-[16ch]"
          >
            Soluções de cuidado para diferentes momentos, rotinas e níveis de
            apoio.
          </Heading>
          <Text tone="muted" className="max-w-[42rem]">
            Nosso portfólio foi estruturado para atender desde demandas
            recorrentes da rotina até situações que exigem acompanhamento
            contínuo e suporte multiprofissional no domicílio.
          </Text>
        </div>

        {/* Featured service card */}
        {featuredService ? (
          <div className="group relative isolate flex flex-col md:block md:aspect-[16/9] lg:h-[clamp(26rem,50svh,32rem)] lg:aspect-auto overflow-hidden rounded-2xl bg-panel-muted opacity-0 section-reveal-delay-1">
            <div className="relative aspect-[4/3] md:absolute md:inset-0">
              {featuredService.imageSrc ? (
                <Image
                  src={featuredService.imageSrc}
                  alt={featuredService.imageAlt ?? featuredService.title}
                  fill
                  sizes="(min-width: 1280px) 80vw, 100vw"
                  className="object-cover object-[50%_34%] transition duration-700 ease-out group-hover:scale-[1.01]"
                />
              ) : null}
              {/* Subtle vignette for contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-60 mix-blend-multiply" />
            </div>

            {/* Card Overlay */}
            <div className="relative z-10 bg-panel p-8 md:absolute md:bottom-8 md:right-8 md:w-[28rem] md:rounded-2xl md:shadow-soft">
              <Text
                as="span"
                size="small"
                className="mb-4 inline-flex items-center font-semibold uppercase tracking-[0.14em] text-brand/78"
              >
                Serviço em destaque
              </Text>
              
              <div className="space-y-4">
                <Heading level="h3">{featuredService.title}</Heading>
                <Text tone="muted" className="max-w-[36ch] flex-1">
                  {featuredService.shortDescription}
                </Text>
              </div>

              <div className="mt-8">
                <Link
                  href={`/servicos/${featuredService.slug}`}
                  className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-brand transition duration-300 ease-out hover:text-clinical focus-visible:ring-2 focus-visible:ring-brand/30"
                >
                  Conhecer este serviço
                  <AppIcon
                    icon={ArrowRight}
                    size="sm"
                    className="transition-transform duration-300 ease-out group-hover/btn:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        ) : null}

        {/* Secondary services list */}
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:gap-y-12 opacity-0 section-reveal-delay-2">
          {remainingMainServices.map((service) => (
            <article key={service.slug} className="border-t border-line/80 pt-6">
              <div className="space-y-3">
                <Heading level="h4">{service.title}</Heading>
                <Text size="small" tone="muted" className="max-w-[42ch]">
                  {service.shortDescription}
                </Text>
                <div className="pt-2">
                  <Link
                    href={`/servicos/${service.slug}`}
                    className="group/link inline-flex items-center gap-2 text-sm font-semibold text-brand transition duration-300 ease-out hover:text-clinical focus-visible:ring-2 focus-visible:ring-brand/30"
                  >
                    Entenda como funciona
                    <AppIcon
                      icon={ArrowRight}
                      size="sm"
                      className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="flex opacity-0 section-reveal-delay-3">
          <Button href="/servicos" variant="secondary" className="w-full sm:w-auto">
            Conheça todos os serviços
          </Button>
        </div>
      </div>
    </Section>
  );
}
