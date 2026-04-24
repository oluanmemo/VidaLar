import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CareersForm } from "@/components/ui/careers-form";
import { Heading } from "@/components/ui/heading";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { careerHighlights } from "@/lib/institutional-content";
import { createPageMetadata } from "@/lib/metadata";
import { siteContact } from "@/lib/site-navigation";

export const metadata: Metadata = createPageMetadata({
  title: "Trabalhe Conosco",
  description:
    "Envie seu currículo para a VidaLar Saúde e faça parte de uma equipe dedicada ao cuidado, ao atendimento domiciliar e ao bem-estar das pessoas.",
  path: "/trabalhe-conosco",
  keywords: [
    "trabalhe conosco saúde domiciliar",
    "vaga cuidador São Paulo",
    "carreiras home care",
    "equipe multidisciplinar saúde",
  ],
});

export default function CareersPage() {
  return (
    <>
      <Section spacing="sm" className="pt-0">
        <PageIntro
          compact
          eyebrow="Carreiras"
          title="Trabalhe Conosco"
          description="Faça parte de uma equipe dedicada ao cuidado e ao bem-estar das pessoas."
          actions={
            <>
              <Button href="#formulario-curriculo">Enviar currículo</Button>
              <Button href={siteContact.emailHref} variant="secondary">
                Enviar por e-mail
              </Button>
            </>
          }
          aside={
            <div className="space-y-4">
              <Text
                as="span"
                size="small"
                className="font-semibold uppercase tracking-[0.14em] text-brand/82"
              >
                Cultura VidaLar
              </Text>
              <Text tone="muted">
                Procuramos profissionais que entendem que cuidar de uma vida
                exige técnica, sensibilidade, responsabilidade e respeito.
              </Text>
              <Text className="font-medium text-copy">
                Atendimento humano, equipe colaborativa e propósito claro.
              </Text>
            </div>
          }
        />
      </Section>

      <Section spacing="md">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.74fr)_minmax(0,1.26fr)] lg:items-start">
          <div className="space-y-5">
            <Heading level="h2" eyebrow="Nosso convite">
              Cuidar de uma vida pede mais do que técnica: pede empatia,
              dedicação e respeito.
            </Heading>
            <Text tone="muted" className="max-w-2xl">
              Na VidaLar, acreditamos que o cuidado começa na forma como cada
              profissional se relaciona com o outro. Isso significa trabalhar
              com atenção, responsabilidade e sensibilidade diante da história e
              das necessidades de cada pessoa.
            </Text>
            <Text tone="muted" className="max-w-2xl">
              Se você se identifica com esse propósito e deseja atuar em um
              ambiente comprometido com o cuidado e com a qualidade de vida das
              pessoas, queremos conhecer você.
            </Text>
          </div>

          <div className="border-l-2 border-brand/18 pl-5">
            <Text className="text-[1.04rem] leading-[1.85] text-copy">
              Buscamos profissionais comprometidos com o cuidado, o respeito à
              individualidade e a construção de vínculos de confiança.
            </Text>
          </div>
        </div>
      </Section>

      <Section spacing="md" tone="muted">
        <div className="space-y-8">
          <div className="max-w-2xl space-y-4">
            <Heading level="h2" eyebrow="Por que fazer parte">
              Um ambiente de trabalho orientado por propósito, colaboração e
              presença humana.
            </Heading>
            <Text tone="muted">
              Valorizamos profissionais que desejam crescer em uma rotina de
              cuidado responsável, próxima das pessoas e alinhada aos valores da
              VidaLar.
            </Text>
          </div>

          <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            {careerHighlights.map((item) => (
              <article key={item.title} className="border-t border-line/80 pt-5">
                <div className="space-y-3">
                  <Heading level="h4">{item.title}</Heading>
                  <Text tone="muted">{item.description}</Text>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="formulario-curriculo" spacing="md">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(320px,0.82fr)] lg:items-start">
          <Card padding="lg" className="overflow-hidden">
            <CareersForm />
          </Card>

          <div className="space-y-8">
            <div className="space-y-3 border-t border-line/80 pt-5">
              <Heading level="h3" eyebrow="Contato alternativo">
                Prefere enviar diretamente?
              </Heading>
              <Text tone="muted">
                Envie seu currículo para nossa equipe e apresente brevemente a
                área em que deseja atuar.
              </Text>
              <a
                href={siteContact.emailHref}
                className="inline-flex max-w-full break-words text-base font-semibold text-brand transition duration-300 ease-out hover:text-clinical focus-visible:ring-2 focus-visible:ring-brand/30"
              >
                {siteContact.email}
              </a>
            </div>

            <div className="space-y-3 border-t border-line/80 pt-5">
              <Heading level="h3" eyebrow="Nossa sede">
                Endereço institucional
              </Heading>
              <address className="break-words not-italic text-base leading-[1.8] text-copy">
                {siteContact.addressLine1}
                <br />
                {siteContact.addressLine2}
              </address>
              <Button href={siteContact.mapsHref} target="_blank" variant="secondary">
                Ver localização
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section spacing="md" tone="bone">
        <div className="border-t border-[rgb(217_207_186_/_0.9)] pt-6">
          <div className="max-w-2xl space-y-4">
            <Heading level="h2" eyebrow="Talentos">
              Estamos sempre em busca de profissionais comprometidos com o
              cuidado e o respeito às pessoas.
            </Heading>
            <Text tone="muted">
              Se a sua trajetória faz sentido para a VidaLar, teremos prazer em
              conhecer melhor o seu perfil.
            </Text>
          </div>
        </div>
      </Section>
    </>
  );
}
