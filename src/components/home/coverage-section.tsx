import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { coverageBlocks } from "@/lib/home-content";

export function CoverageSection() {
  return (
    <Section
      id="abrangencia"
      spacing="md"
      tone="bone"
      className="lg:flex lg:min-h-[calc(100svh-var(--header-offset))] lg:items-center lg:py-16"
    >
      {/* Subtle background texture via pseudo-element */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "url(/images/coverage-map-sao-paulo.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative space-y-8">
        <div className="max-w-3xl space-y-4">
          <Heading
            level="h2"
            numeral="08"
            eyebrow="Área de abrangência"
          >
            Atendimento em toda a Grande São Paulo, com cobertura organizada
            por região.
          </Heading>

          <Text tone="muted" className="max-w-3xl">
            Atendemos a capital paulista, o ABC e diversos municípios da
            Grande São Paulo. Assim, conseguimos oferecer mais proximidade na
            operação e mais clareza para pacientes e famílias.
          </Text>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {coverageBlocks.map((block) => (
            <div
              key={block.title}
              className="rounded-[var(--radius-md)] border border-line-bone/80 bg-panel-elevated px-6 py-6 shadow-card transition-shadow duration-300 hover:shadow-card-strong"
            >
              <div className="space-y-4">
                <Heading level="h3">{block.title}</Heading>
                <Text tone="muted">{block.description}</Text>
                <div className="flex flex-wrap gap-2">
                  {block.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-full border border-line-bone/90 bg-panel px-3 py-1.5 text-sm font-medium text-copy"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-line-bone/85 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Text tone="muted" className="max-w-2xl text-sm">
            Também atendemos Interior, Vale do Paraíba, Litoral Norte e Baixada Santista sob consulta prévia de viabilidade.
          </Text>
          <Button href="/abrangencia" variant="secondary" className="shrink-0">
            Confira nossa cobertura
          </Button>
        </div>
      </div>
    </Section>
  );
}
