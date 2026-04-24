import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Heading } from "@/components/ui/heading";
import { AppIcon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { complementaryServices } from "@/lib/services";

export function ComplementaryServicesSection() {
  return (
    <section
      className="relative overflow-hidden bg-ink py-[var(--spacing-section-md)] md:py-[var(--spacing-section-lg)] lg:flex lg:min-h-[calc(100svh-var(--header-offset))] lg:items-center lg:py-16"
    >
      <div className="relative mx-auto w-full max-w-[var(--container-xl)] px-5 sm:px-6 lg:px-8">
        <div className="space-y-10">
          <div className="max-w-2xl space-y-4">
            <Heading
              level="h2"
              eyebrow="Serviços complementares"
              numeralTone="light"
              className="text-white"
            >
              <span className="text-white">
                Amplitude assistencial sem perder clareza ou foco.
              </span>
            </Heading>
            <Text className="text-white/78">
              Além dos serviços centrais, a VidaLar oferece atendimentos
              complementares que ampliam o suporte ao paciente com segurança e
              personalização.
            </Text>
          </div>

          <div className="grid gap-x-10 gap-y-0 md:grid-cols-3">
            {complementaryServices.map((service) => (
              <article
                key={service.slug}
                className="border-t border-white/12 pt-6 pb-6"
              >
                <div className="space-y-3">
                  <Heading level="h4">
                    <span className="text-white">{service.title}</span>
                  </Heading>
                  <Text size="small" className="text-white/68">
                    {service.shortDescription}
                  </Text>
                  <Link
                    href={`/servicos/${service.slug}`}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#8ed9cf] transition duration-300 ease-out hover:text-white focus-visible:ring-2 focus-visible:ring-white/30"
                  >
                    Veja como podemos ajudar
                    <AppIcon
                      icon={ArrowRight}
                      size="sm"
                      className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
