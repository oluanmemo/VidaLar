import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { aboutMedia } from "@/lib/home-content";

const aboutMediaHeight = { minHeight: "clamp(22rem, 46vw, 36rem)" } as const;

export function AboutSection() {
  return (
    <Section
      id="quem-somos"
      spacing="md"
      tone="bone"
      className="lg:flex lg:min-h-[calc(100svh-var(--header-offset))] lg:items-center lg:py-16"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.98fr)_minmax(320px,1.02fr)] lg:items-center">
        {/* Text column — left */}
        <div className="space-y-6">
          <Heading
            level="h2"
            numeral="05"
            eyebrow="Quem Somos"
          >
            Cuidado profissional com humanidade, presença e escuta genuína.
          </Heading>

          {/* Blockquote promoted above body text */}
          <figure className="max-w-xl">
            <span
              aria-hidden="true"
              className="font-serif text-[4rem] leading-[0.6] text-brand/25"
            >
              &ldquo;
            </span>
            <blockquote className="mt-2 font-serif text-[clamp(1.45rem,2.2vw,1.9rem)] font-light leading-[1.42] tracking-[-0.005em] text-copy">
              Cada vida tem sua história e é merecedora de carinho,
              dignidade, atenção e respeito.
            </blockquote>
          </figure>

          <Text className="max-w-xl text-copy/92">
            Somos um time de profissionais especializados em cuidados, com
            larga experiência em atendimento domiciliar e um propósito claro:
            oferecer o melhor e mais seguro cuidado às vidas que nos são
            confiadas.
          </Text>

          <Text tone="muted" className="max-w-xl">
            Para nós, cada vida é singular. Respeitamos a história, a
            dignidade, as particularidades e os desejos de cada paciente,
            enquanto ouvimos com atenção os familiares para construir um
            cuidado realmente próximo e individualizado.
          </Text>

          <Button href="/quem-somos" variant="secondary">
            Conheça nossa história
          </Button>
        </div>

        {/* Image column — right, with layered accent image */}
        <div className="relative">
          <div className="ml-auto w-[92%] overflow-hidden rounded-[2.4rem] shadow-frame image-reveal">
            <div className="relative" style={aboutMediaHeight}>
              <Image
                src={aboutMedia.src}
                alt={aboutMedia.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
          {/* Accent image overlapping bottom-left */}
          <div className="absolute bottom-[-1.25rem] left-[-1.25rem] w-[36%] overflow-hidden rounded-[1.4rem] border-[8px] border-bone shadow-frame">
            <div className="relative" style={{ aspectRatio: "4/5" }}>
              <Image
                src="/images/aferindo-senhora.webp"
                alt="Profissional aferindo pressão arterial de paciente domiciliar."
                fill
                sizes="(min-width: 1024px) 15vw, 36vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
