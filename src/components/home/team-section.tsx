import Image from "next/image";

import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import {
  teamFocusGroups,
  teamSectionMedia,
  teamSpecialties,
} from "@/lib/home-content";

export function TeamSection() {
  return (
    <Section spacing="md" tone="bone" className="lg:py-16">
      <div className="space-y-10 lg:space-y-10">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.78fr)] lg:items-end lg:gap-12">
          <Heading
            level="h2"
            eyebrow="Equipe multidisciplinar"
            className="max-w-[14ch]"
          >
            Diferentes especialidades, uma mesma leitura do cuidado em casa.
          </Heading>

          <div className="space-y-4 lg:max-w-[29rem] lg:justify-self-end">
            <Text tone="muted" className="max-w-[31rem]">
              O cuidado domiciliar pede leitura clínica, reabilitação,
              comunicação e acolhimento articulados entre si, sempre no
              contexto real da família.
            </Text>
            <p className="max-w-[38ch] text-sm leading-[1.75] text-copy/78">
              Cada profissional entra no momento certo, com troca entre equipe,
              escuta atenta e clareza para orientar decisões ao longo da
              rotina.
            </p>
          </div>
        </div>

        <figure className="space-y-4">
          <div className="relative aspect-[1823/863] overflow-hidden rounded-[2.25rem] bg-panel shadow-[0_24px_50px_-42px_rgba(24,52,60,0.22)]">
            <Image
              src={teamSectionMedia.src}
              alt={teamSectionMedia.alt}
              fill
              sizes="(min-width: 1280px) 1200px, (min-width: 1024px) calc(100vw - 64px), 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="grid gap-3 border-t border-line-bone/85 pt-4 text-sm leading-[1.75] text-copy-muted lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-8">
            <p className="font-semibold text-copy">
              Coordenação entre especialidades no ambiente real da casa.
            </p>
            <p>
              Enfermagem, reabilitação, comunicação e apoio emocional entram em
              cena conforme a condição clínica, a autonomia possível e a forma
              como a família vive o cuidado no dia a dia.
            </p>
          </figcaption>
        </figure>

        <div className="grid gap-7 lg:grid-cols-3">
          {teamFocusGroups.map((group, index) => (
            <section
              key={group.title}
              className="border-t border-line-bone/85 pt-5"
              aria-labelledby={`team-group-${index}`}
            >
              <div className="space-y-4">
                <Heading
                  level="h3"
                  className="max-w-[17ch] text-[1.22rem] leading-[1.2]"
                  id={`team-group-${index}`}
                >
                  {group.title}
                </Heading>
                <dl className="space-y-4">
                  {group.areas.map((area) => (
                    <div key={area.title} className="space-y-1.5">
                      <dt className="text-[0.98rem] font-semibold text-copy">
                        {area.title}
                      </dt>
                      <dd className="text-[0.95rem] leading-[1.72] text-copy-muted">
                        {area.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          ))}
        </div>

        <div className="border-t border-line-bone/90 pt-6">
          <p className="max-w-[68rem] text-sm leading-[1.75] text-copy-muted">
            Também contamos com {teamSpecialties.join(", ")}.
          </p>
        </div>
      </div>
    </Section>
  );
}
