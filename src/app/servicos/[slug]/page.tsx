import type { Metadata } from "next";
import { ArrowLeft, Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CommitmentBand } from "@/components/layout/commitment-band";
import { ServiceIcon } from "@/components/services/service-icon";
import { ServicePreviewCard } from "@/components/services/service-preview-card";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { AppIcon } from "@/components/ui/icon";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { ctaMedia } from "@/lib/home-content";
import { createPageMetadata } from "@/lib/metadata";
import {
  getRelatedServices,
  getServiceBySlug,
  services,
} from "@/lib/services";
import { siteContact } from "@/lib/site-navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

type ServiceDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return createPageMetadata({
      title: "Serviço",
      description:
        "Conheça as soluções de atendimento domiciliar e saúde domiciliar da VidaLar Saúde em São Paulo.",
      path: "/servicos",
      keywords: ["serviços de atendimento domiciliar"],
    });
  }

  const serviceKeywords = [
    service.title,
    service.slug === "home-care" ? "home care" : "atendimento domiciliar",
    service.slug === "cuidador" ? "cuidador" : "saúde domiciliar",
  ];

  return createPageMetadata({
    title: service.title,
    description: `${service.shortDescription} Conheça este serviço da VidaLar Saúde para atendimento domiciliar e saúde domiciliar em São Paulo.`,
    path: `/servicos/${service.slug}`,
    image: service.imageSrc,
    keywords: serviceKeywords,
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service.slug, 3);
  const categoryLabel =
    service.category === "main"
      ? "Cuidado domiciliar"
      : "Atendimento complementar";

  return (
    <>
      <Section spacing="sm" tone="bone" className="pt-0">
        <PageIntro
          compact
          eyebrow={categoryLabel}
          title={service.title}
          description={service.longDescription}
          leadIn={
            <Link
              href="/servicos"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand transition duration-300 ease-out hover:text-clinical focus-visible:ring-2 focus-visible:ring-brand/30"
            >
              <AppIcon
                icon={ArrowLeft}
                size="sm"
                className="transition-transform duration-300 ease-out group-hover:-translate-x-0.5"
              />
              Voltar para serviços
            </Link>
          }
          backgroundImage={
            service.imageSrc
              ? {
                  src: service.imageSrc,
                  position: "65% 35%",
                  opacity: 0.18,
                  fadeFrom: "rgb(247 242 230)",
                }
              : undefined
          }
          actions={
            <>
              <Button href={siteContact.whatsAppHref} target="_blank">
                Falar no WhatsApp
              </Button>
              <Button href="/contato" variant="secondary">
                Solicitar orientação
              </Button>
            </>
          }
          aside={
            <div className="space-y-4">
              <Text
                as="span"
                size="small"
                className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.14em] text-brand/82"
              >
                <ServiceIcon
                  icon={service.icon}
                  className="h-4 w-4"
                  strokeWidth={1.75}
                />
                {categoryLabel}
              </Text>
              <Text tone="muted">{service.supportingDescription}</Text>
              <Text className="font-medium text-copy">
                {siteContact.availability}
              </Text>
            </div>
          }
        />
      </Section>

      <Section spacing="md" tone="muted">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-start">
          <Heading level="h2" numeral="02" eyebrow="Benefícios">
            O que esse serviço ajuda a organizar no cuidado.
          </Heading>
          <ul className="space-y-0">
            {service.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 border-t border-line/80 pb-4 pt-4"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <Text tone="muted">{benefit}</Text>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section spacing="md">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-start">
          <Heading level="h2" numeral="03" eyebrow="Quando costuma ser indicado">
            Situações em que esse apoio pode fazer sentido.
          </Heading>
          <ul className="space-y-0">
            {service.idealCases.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-t border-line/80 pb-4 pt-4"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <Text tone="muted">{item}</Text>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CommitmentBand
        numeral="04"
        eyebrow="Próximo passo"
        headline="Converse com a nossa equipe para entender se este serviço se encaixa na sua necessidade."
        description="O atendimento ideal depende do momento clínico, da rotina da casa e do nível de apoio necessário. Podemos orientar esse caminho com clareza e sem promessas genéricas."
        imageSrc={ctaMedia.src}
        imageAlt={ctaMedia.alt}
      />

      <Section spacing="md">
        <div className="space-y-8">
          <div className="max-w-2xl space-y-4">
            <Heading level="h2" numeral="05" eyebrow="Outros serviços">
              Veja outras soluções que também podem apoiar o cuidado domiciliar.
            </Heading>
            <Text tone="muted">
              Dependendo do caso, outras frentes de atendimento podem fazer mais
              sentido ou complementar o suporte já considerado.
            </Text>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {relatedServices.map((relatedService) => (
              <ServicePreviewCard
                key={relatedService.slug}
                service={relatedService}
              />
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
