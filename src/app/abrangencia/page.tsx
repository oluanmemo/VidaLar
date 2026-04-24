import type { CSSProperties } from "react";

import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";

import { CommitmentBand } from "@/components/layout/commitment-band";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { AppIcon } from "@/components/ui/icon";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { ctaMedia } from "@/lib/home-content";
import {
  coverageConsultationAreas,
  coverageGroups,
} from "@/lib/institutional-content";
import { createPageMetadata } from "@/lib/metadata";
import { siteContact } from "@/lib/site-navigation";

const coverageMapImage = "/images/coverage-area-bg-sao-paulo-city-poster.jpg";
const coverageStateMapImage = "/images/coverage-state-map-sp.jpg";

const stateMapFeatherMask: CSSProperties = {
  WebkitMaskImage:
    "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.82) 68%, rgba(0,0,0,0.26) 86%, rgba(0,0,0,0) 100%)",
  maskImage:
    "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.82) 68%, rgba(0,0,0,0.26) 86%, rgba(0,0,0,0) 100%)",
};

export const metadata: Metadata = createPageMetadata({
  title: "Área de Abrangência",
  description:
    "Veja a área de abrangência da VidaLar Saúde para atendimento domiciliar, home care e saúde domiciliar em São Paulo, no ABC e em municípios da Grande São Paulo.",
  path: "/abrangencia",
  keywords: [
    "área de abrangência home care",
    "atendimento domiciliar São Paulo",
    "home care ABC",
    "saúde domiciliar Grande São Paulo",
  ],
});

export default function CoveragePage() {
  return (
    <>
      <Section spacing="sm" tone="default" className="bg-white pt-0 pb-0">
        <PageIntro
          compact
          className="flex min-h-[100svh] flex-col justify-center pb-14 sm:pb-16 lg:pb-20"
          eyebrow="Área de Abrangência"
          title="Atendemos São Paulo, o ABC e diversos municípios da Grande São Paulo."
          description="Atendimento domiciliar na capital, no ABC e em diferentes municípios da região metropolitana, alinhado à necessidade de cada paciente."
          backdrop={
            <div className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2">
              <div className="relative h-full w-full overflow-hidden bg-white">
                <div className="absolute inset-0 pointer-events-none">
                  <Image
                    src={coverageMapImage}
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="scale-[1.02] object-cover object-center opacity-[0.28]"
                  />
                </div>

                {/* ── White fade: broad readability gradient for all text columns ── */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.88)_30%,rgba(255,255,255,0.72)_60%,rgba(255,255,255,0.55)_85%,rgba(255,255,255,0.45)_100%)]"
                />

                {/* ── Top fade to white ── */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-16 bg-[linear-gradient(0deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.6)_100%)]"
                />
              </div>
            </div>
          }
          actions={
            <>
              <Button href="/contato">
                <AppIcon icon={MapPin} size="sm" />
                Consultar cobertura
              </Button>
              <Button href={siteContact.phoneHref} variant="secondary">
                <AppIcon icon={Phone} size="sm" />
                Ligar para a equipe
              </Button>
            </>
          }
          aside={
            <div className="space-y-4 lg:ml-auto lg:max-w-[19rem]">
              <Text
                as="span"
                size="small"
                className="inline-flex items-center font-semibold uppercase tracking-[0.16em] text-brand/82"
              >
                Cobertura metropolitana
              </Text>
              <Text className="text-copy/78">
                Capital, ABC e municípios estratégicos da Grande São Paulo com
                organização por eixo e avaliação conforme a necessidade
                assistencial.
              </Text>
              <div className="space-y-2 border-l-2 border-brand/25 pl-5">
                <Text size="small" className="text-copy/68">
                  Para regiões fora do eixo principal de atuação, orientamos
                  que a família entre em contato antes para confirmar
                  disponibilidade.
                </Text>
                <Text size="small" className="font-medium text-copy">
                  {siteContact.availability}
                </Text>
              </div>
            </div>
          }
        />
      </Section>

      <Section
        spacing="md"
        tone="default"
        className="bg-[linear-gradient(180deg,rgb(252_250_245)_0%,rgb(247_242_230)_100%)]"
      >
        <div className="space-y-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(280px,0.72fr)] lg:items-center lg:gap-12">
            <div className="max-w-2xl space-y-4">
              <Heading
                level="h2"
                eyebrow="Onde atendemos"
                eyebrowClassName="text-copy-muted/72"
                className="text-copy"
              >
                Cobertura organizada por região para facilitar sua consulta.
              </Heading>
              <Text className="text-copy/78">
                Abaixo estão as principais áreas em que a VidaLar atua com maior
                frequência. Em todos os casos, o atendimento é alinhado conforme
                a necessidade assistencial e a realidade de cada família.
              </Text>
            </div>

            <div className="relative mx-auto w-full max-w-[23rem] lg:mr-0 lg:max-w-[26rem]">
              <div
                aria-hidden="true"
                className="absolute inset-[-6%] rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_48%,rgba(35,123,137,0.16)_0%,rgba(35,123,137,0.07)_30%,rgba(247,242,230,0)_72%)] blur-xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-[14%] bottom-[10%] h-12 rounded-full bg-[rgba(24,52,60,0.14)] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-[8%] top-[10%] h-[72%] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.82)_0%,rgba(255,255,255,0.28)_38%,rgba(255,255,255,0)_74%)] blur-2xl"
              />
              <div className="relative aspect-[1/1]">
                <div
                  aria-hidden="true"
                  className="absolute inset-[4%] rounded-[2.2rem] bg-[linear-gradient(145deg,rgba(255,255,255,0.42)_0%,rgba(255,255,255,0.06)_54%,rgba(247,242,230,0)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={stateMapFeatherMask}
                >
                  <Image
                    src={coverageStateMapImage}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 26rem, 72vw"
                    className="scale-[1.04] object-contain object-center opacity-[0.22] blur-[20px]"
                  />
                </div>
                <Image
                  src={coverageStateMapImage}
                  alt="Contorno do estado de São Paulo."
                  fill
                  sizes="(min-width: 1024px) 26rem, 72vw"
                  className="object-contain object-center opacity-[0.92] mix-blend-multiply drop-shadow-[0_24px_42px_rgba(24,52,60,0.14)]"
                  style={stateMapFeatherMask}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(247,242,230,0)_42%,rgba(247,242,230,0.16)_72%,rgba(247,242,230,0.62)_100%)]"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {coverageGroups.map((group) => (
              <div key={group.title} className="border-t border-line/70 pt-5">
                <div className="space-y-4">
                  <Heading level="h3" className="text-copy">
                    {group.title}
                  </Heading>
                  <Text className="text-copy/76">{group.description}</Text>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-full border border-line/85 bg-white/82 px-3 py-1.5 text-sm font-medium text-copy shadow-[0_18px_32px_-24px_rgba(24,52,60,0.14)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section spacing="md">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
          <div className="space-y-4">
            <Heading level="h2" eyebrow="Atendimentos sob consulta">
              Também avaliamos solicitações em outras regiões do estado.
            </Heading>
            <Text tone="muted" className="max-w-2xl">
              Para casos no interior, no Vale do Paraíba, no Litoral Norte e na
              Baixada Santista, a orientação é entrar em contato com a nossa
              equipe. Assim, conseguimos entender melhor a demanda e confirmar a
              viabilidade do atendimento.
            </Text>
          </div>

          <div className="grid gap-x-10 gap-y-5 md:grid-cols-2">
            {coverageConsultationAreas.map((area) => (
              <div key={area} className="border-t border-line/80 pt-5">
                <Text tone="muted">{area}</Text>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CommitmentBand
        numeral="03"
        eyebrow="Confirmar disponibilidade"
        headline="Se você quer saber se a VidaLar atende a sua região, podemos orientar rapidamente."
        description="Fale com a nossa equipe para confirmar cobertura, entender o formato de atendimento possível e esclarecer os próximos passos."
        imageSrc={ctaMedia.src}
        imageAlt={ctaMedia.alt}
      />
    </>
  );
}
