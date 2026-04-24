import Image from "next/image";

import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { careIndications } from "@/lib/home-content";

export function CareIndicationsSection() {
  return (
    <Section
      spacing="md"
      tone="bone"
      className="lg:flex lg:min-h-[calc(100svh-var(--header-offset))] lg:items-center lg:py-16"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
        <div className="space-y-8">
          <div className="max-w-2xl space-y-4">
            <Heading
              level="h2"
              numeral="06"
              eyebrow="Quando esse cuidado pode ser indicado"
            >
              Situações em que o home care e o atendimento domiciliar costumam
              fazer sentido.
            </Heading>
            <Text tone="muted" className="max-w-xl">
              Cada caso precisa de avaliação individual, mas alguns contextos
              costumam pedir mais presença, organização e suporte profissional
              no dia a dia da família.
            </Text>
          </div>

          <div className="max-w-[34rem] overflow-hidden rounded-[var(--radius-lg)] shadow-frame image-reveal">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/enfermeira-cuidando-senhora.png"
                alt="Enfermeira cuidando de paciente em atendimento domiciliar."
                fill
                sizes="(min-width: 1024px) 34rem, 100vw"
                className="object-cover object-[42%_45%]"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:pt-24">
          {careIndications.map((item) => (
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
  );
}
