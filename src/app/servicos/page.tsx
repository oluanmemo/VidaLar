import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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
import { complementaryServices, mainServices } from "@/lib/services";
import { siteContact } from "@/lib/site-navigation";

export const metadata: Metadata = createPageMetadata({
  title: "Serviços de home care e atendimento domiciliar",
  description:
    "Conheça os serviços da VidaLar Saúde em São Paulo: home care, cuidador, acompanhamento, monitoramento de pacientes e soluções complementares em saúde domiciliar.",
  path: "/servicos",
  keywords: [
    "serviços de home care",
    "serviços de cuidador",
    "monitoramento de pacientes",
    "saúde domiciliar em São Paulo",
  ],
});

export default function ServicesPage() {
  const [featuredService, ...remainingMainServices] = mainServices;

  return (
    <>
      <Section spacing="sm" tone="bone" className="pt-0 pb-0">
        <PageIntro
          compact
          className="flex min-h-[100svh] flex-col justify-center pb-14 sm:pb-16 lg:pb-20"
          eyebrow="Serviços"
          title="Cuidado domiciliar estruturado para diferentes necessidades e momentos de saúde."
          description="Home care, cuidador, acompanhamento e outros atendimentos de saúde domiciliar para apoiar pacientes e famílias com proximidade e segurança."
          titleClassName="sm:max-w-[13ch] lg:max-w-[17ch] xl:max-w-[18ch]"
          backgroundImage={{
            src: "/images/aferindo-senhora.webp",
            position: "72% 35%",
            opacity: 0.16,
            fadeFrom: "rgb(247 242 230)",
          }}
          actions={
            <>
              <Button href={siteContact.whatsAppHref} target="_blank">
                Falar no WhatsApp
              </Button>
              <Button href={siteContact.phoneHref} variant="secondary">
                Ligar agora
              </Button>
            </>
          }
          aside={
            <div className="space-y-5">
              <div className="overflow-hidden rounded-[1.8rem] border border-[rgb(217_207_186_/_0.9)] bg-white shadow-card">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/images/home-care-quais-sao-beneficios.jpg"
                    alt="Profissional auxiliando paciente em cadeira de rodas durante cuidado domiciliar."
                    fill
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    className="object-cover object-[36%_center]"
                  />
                </div>
              </div>
              <div className="space-y-3 border-l-2 border-brand/25 pl-5">
                <p className="text-sm leading-[1.72] text-copy/80">
                  Avaliação individual para entender contexto clínico e rotina familiar. Equipe orientada por presença humana e responsabilidade técnica.
                </p>
              </div>
            </div>
          }
        />
      </Section>

      <Section spacing="md" tone="muted">
        <div className="space-y-10">
          <div className="max-w-2xl space-y-4">
            <Heading level="h2" numeral="01" eyebrow="Serviços principais">
              Soluções centrais para acompanhamento contínuo e cuidado mais
              próximo no domicílio.
            </Heading>
            <Text tone="muted">
              Esses serviços formam o núcleo assistencial da VidaLar e ajudam a
              estruturar a rotina de cuidado com apoio profissional, presença
              humana e organização adequada ao momento de cada paciente.
            </Text>
          </div>

          {featuredService ? (
            <ServicePreviewCard
              featured
              service={featuredService}
              imageSizes="(min-width: 1280px) 54vw, 100vw"
              ctaLabel="Ver serviço"
            />
          ) : null}

          <div className="grid gap-5 md:grid-cols-3">
            {remainingMainServices.map((service) => (
              <ServicePreviewCard
                key={service.slug}
                service={service}
                ctaLabel="Ver serviço"
              />
            ))}
          </div>
        </div>
      </Section>

      <section className="relative isolate overflow-hidden bg-bone">
        <Image
          src="/images/home-care-aparelhos-equipamentos-medicos.jpg"
          alt=""
          fill
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover opacity-[0.14]"
          priority={false}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(247_242_230_/_0.82)_0%,rgb(247_242_230_/_0.94)_100%)]"
        />
        <Section spacing="md" tone="transparent">
          <div className="space-y-10">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end">
              <Heading level="h2" numeral="02" eyebrow="Atendimentos complementares">
                Recursos adicionais para ampliar o suporte quando o caso pede
                um cuidado mais específico.
              </Heading>
              <Text tone="muted" className="max-w-xl">
                Os serviços complementares ajudam a compor um atendimento mais
                ajustado à realidade do paciente, sem excesso de complexidade
                e com foco no que realmente faz sentido para a família.
              </Text>
            </div>

            <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
              {complementaryServices.map((service, index) => (
                <article key={service.slug} className="border-t border-line/80 pt-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 text-brand">
                        <ServiceIcon icon={service.icon} className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <p
                        aria-hidden="true"
                        className="serif-numeral text-xs tracking-[0.2em] text-copy-muted/60"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </p>
                    </div>
                    <Heading level="h4">{service.title}</Heading>
                    <Text size="small" tone="muted">
                      {service.shortDescription}
                    </Text>
                    <Link
                      href={`/servicos/${service.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-brand transition duration-300 ease-out hover:text-clinical focus-visible:ring-2 focus-visible:ring-brand/30"
                    >
                      Detalhes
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
        </Section>
      </section>

      <CommitmentBand
        numeral="03"
        eyebrow="Converse com a nossa equipe"
        headline="Se você precisa entender qual serviço faz sentido para o seu caso, podemos orientar esse primeiro passo."
        description="O melhor formato de cuidado depende da condição do paciente, da rotina da família e do suporte já existente. Nossa equipe está disponível para ouvir e indicar o caminho mais adequado."
        imageSrc={ctaMedia.src}
        imageAlt={ctaMedia.alt}
      />
    </>
  );
}
