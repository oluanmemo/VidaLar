import type { Metadata } from "next";
import Image from "next/image";

import { CommitmentBand } from "@/components/layout/commitment-band";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { aboutMedia, historyMedia, ctaMedia } from "@/lib/home-content";
import {
  aboutHighlights,
  aboutValues,
  teamDisciplines,
} from "@/lib/institutional-content";
import { createPageMetadata } from "@/lib/metadata";

const aboutHeroMinHeight = {
  minHeight: "clamp(35rem, calc(100svh - 3.5rem), 48rem)",
} as const;

export const metadata: Metadata = createPageMetadata({
  title: "Quem Somos",
  description:
    "Conheça a história, os valores e a equipe da VidaLar Saúde, referência em atendimento domiciliar, home care e saúde domiciliar com cuidado humanizado em São Paulo.",
  path: "/quem-somos",
  image: aboutMedia.src,
  keywords: [
    "quem somos VidaLar Saúde",
    "equipe multidisciplinar",
    "home care humanizado",
    "saúde domiciliar",
  ],
});

/* ── highlight icons (inline SVG kept lightweight) ── */
const highlightIcons = [
  /* People / team */
  <svg key="team" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  /* Clipboard / personalised */
  <svg key="plan" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M9 14l2 2 4-4"/></svg>,
  /* Activity / monitoring */
  <svg key="monitor" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
] as const;

export default function AboutPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="relative isolate overflow-hidden bg-ink lg:h-[100svh] lg:min-h-0"
        style={aboutHeroMinHeight}
      >
        <Image
          src={aboutMedia.src}
          alt={aboutMedia.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[55%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,32,38,0.32) 0%, rgba(13,32,38,0.62) 42%, rgba(13,32,38,0.94) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(13,32,38,0.96) 0%, rgba(13,32,38,0.88) 28%, rgba(13,32,38,0.62) 52%, rgba(13,32,38,0.22) 76%, rgba(13,32,38,0.06) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(80% 64% at 16% 22%, rgba(35,123,137,0.18) 0%, rgba(35,123,137,0.06) 40%, transparent 70%)",
          }}
        />

        <Container
          size="xl"
          className="relative flex items-end pb-8 pt-[calc(var(--header-offset)+0.45rem)] sm:pb-10 sm:pt-[calc(var(--header-offset)+0.75rem)] lg:h-[100svh] lg:min-h-0 lg:items-center lg:pb-10 lg:pt-[calc(var(--header-offset)+0.45rem)]"
          style={aboutHeroMinHeight}
        >
          <div className="max-w-[33rem] space-y-4 reveal-up sm:space-y-5">
            <div className="space-y-2.5 sm:space-y-3">
              <span className="inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/62 sm:text-[0.74rem]">
                <span aria-hidden="true" className="h-px w-8 bg-[#8ed9cf]/70" />
                Quem Somos
              </span>

              <h1 className="max-w-[15ch] text-balance font-sans text-[clamp(2.35rem,5.2vw,4rem)] font-bold leading-[0.95] tracking-[-0.04em] text-white">
                Quando o cuidado sai do hospital, a responsabilidade aumenta.
              </h1>
            </div>

            <p className="max-w-[28rem] text-[0.96rem] leading-[1.66] text-white/78 lg:text-[1rem] lg:leading-[1.72]">
              A VidaLar nasceu para oferecer atendimento domiciliar próximo, seguro e alinhado à realidade de cada paciente e família.
            </p>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/contato">Fale com a nossa equipe</Button>
              <Button href="/servicos" variant="secondary">
                Conheça os serviços
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 01 · Atuação (block cards) ── */}
      <section className="relative isolate overflow-hidden bg-bone">
        <Container size="xl" className="py-24 lg:py-32">
          <div className="relative pl-6 sm:pl-8 lg:pl-10">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 top-0 w-[3px] rounded-full bg-brand/20"
            />
            <div className="space-y-12 lg:space-y-14">
              <Heading
                level="h2"
                numeral="01"
                eyebrow="Nossa atuação"
                className="max-w-[16ch] text-[clamp(1.8rem,3vw,2.5rem)] font-light leading-[1.1] tracking-[-0.03em]"
              >
                Organizamos o cuidado de forma clara, responsável e próxima da
                rotina de cada família.
              </Heading>

              <div className="grid gap-8 md:grid-cols-3 md:gap-10">
                {aboutHighlights.map((item, index) => (
                  <article
                    key={item.title}
                    className="group space-y-4 border-t-2 border-brand/18 pt-6 transition-colors duration-500 hover:border-brand/50"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/8 text-brand transition-colors duration-500 group-hover:bg-brand/14">
                      {highlightIcons[index]}
                    </div>
                    <h3 className="font-sans text-[1.15rem] font-semibold leading-[1.3] tracking-[-0.015em] text-copy">
                      {item.title}
                    </h3>
                    <Text tone="muted" size="small" className="leading-[1.75]">
                      {item.description}
                    </Text>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 02 · Missão e valores (editorial moment) ── */}
      <Section className="py-16 lg:py-20" tone="muted">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div className="order-2 overflow-hidden rounded-[2.2rem] shadow-frame lg:order-1">
            <div className="group relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="/images/home-care-quais-sao-beneficios.jpg"
                alt="Profissional de saúde conversando com paciente em atendimento domiciliar."
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-[70%_20%] transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand/10 mix-blend-multiply" />
            </div>
          </div>

          <div className="order-1 space-y-8 lg:order-2">
            <div className="space-y-4">
              <Heading
                level="h2"
                numeral="02"
                eyebrow="Missão e valores"
                className="max-w-prose text-[clamp(1.5rem,2.5vw,2rem)]"
              >
                O cuidado domiciliar só faz sentido quando une técnica,
                sensibilidade e respeito ao modo de vida de cada pessoa.
              </Heading>

              {/* ── Editorial quote moment ── */}
              <figure className="relative my-6 border-l-[3px] border-brand/40 pl-6 sm:my-8 sm:pl-8">
                <span
                  aria-hidden="true"
                  className="font-serif text-[3.5rem] leading-[0.5] text-brand/20"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-1 font-serif text-[clamp(1.2rem,1.8vw,1.55rem)] font-light leading-[1.38] tracking-[-0.01em] text-copy">
                  Vocês literalmente salvam vidas. Esse cuidado mudou a história da nossa família.
                </blockquote>
              </figure>

              <Text tone="muted" className="max-w-prose">
                Nossa missão é oferecer suporte seguro e humano para pacientes
                e famílias, estruturando atendimentos que tragam mais clareza,
                conforto e confiança no dia a dia do cuidado.
              </Text>
            </div>

            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {aboutValues.map((value, index) => (
                <article
                  key={value.title}
                  className="space-y-3 border-t border-line/80 pt-5"
                >
                  <p
                    aria-hidden="true"
                    className="serif-numeral text-xs tracking-[0.2em] text-brand/70"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <Heading level="h4">{value.title}</Heading>
                  <Text tone="muted" size="small" className="leading-[1.75]">
                    {value.description}
                  </Text>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── SECTION 03 · História ── */}
      <Section className="py-24 lg:py-32" tone="bone">
        <div className="grid gap-10 lg:grid-cols-[minmax(300px,0.82fr)_minmax(0,1.18fr)] lg:items-center">
          <div className="overflow-hidden rounded-[2.4rem] shadow-frame">
            <div className="group relative aspect-[5/4] sm:aspect-[16/11] lg:aspect-[3/4]">
              <Image
                src={historyMedia.src}
                alt={historyMedia.alt}
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="object-cover object-[30%_center] transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand/10 mix-blend-multiply" />
            </div>
          </div>

          <div className="space-y-6 lg:pl-4">
            <Heading
              level="h2"
              numeral="03"
              eyebrow="Nossa história"
              className="text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-[1.05] tracking-[-0.04em]"
            >
              Uma empresa criada para responder com humanidade às novas
              necessidades do cuidado.
            </Heading>

            <figure className="max-w-2xl">
              <span
                aria-hidden="true"
                className="font-serif text-[4rem] leading-[0.6] text-brand/25"
              >
                &ldquo;
              </span>
              <blockquote className="mt-1 font-serif text-[clamp(1.35rem,2vw,1.8rem)] font-light leading-[1.34] tracking-[-0.01em] text-copy">
                Nosso negócio é a nossa vida. Fazemos sempre o nosso melhor
                para pacientes, familiares e colaboradores.
              </blockquote>
            </figure>

            <Text className="max-prose text-copy/92">
              A VidaLar surgiu do encontro entre propósito, estudo do setor de
              saúde e desejo real de melhorar a qualidade de vida das pessoas em
              atendimento domiciliar.
            </Text>
            <Text tone="muted" className="max-prose">
              Mantivemos um ponto central: cada caso precisa ser compreendido em
              sua singularidade. Organizamos atendimentos individualizados,
              atentos à cultura, à história e ao momento de vida de cada paciente.
            </Text>
          </div>
        </div>
      </Section>

      {/* ── CTA · "Sua família precisa..." (texture + radial light) ── */}
      <section className="relative isolate overflow-hidden bg-brand py-20 sm:py-24 lg:py-32">
        {/* directional gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,transparent_0%,rgba(16,52,59,0.3)_100%)]"
        />
        {/* subtle dot grain */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        {/* radial highlight — lifts from "flat template" feel */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 30% 40%, rgba(142,217,207,0.18) 0%, transparent 70%)",
          }}
        />
        {/* micro noise texture */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.035]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundRepeat: "repeat",
            backgroundSize: "128px 128px",
          }}
        />

        <Container size="md" className="text-center">
          <div className="space-y-8 reveal-up">
            <h2 className="text-balance font-sans text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.1] tracking-[-0.03em] text-white">
              Sua família precisa de <span className="font-semibold text-[#8ed9cf]">suporte domiciliar</span> hoje?
            </h2>
            <p className="mx-auto max-w-2xl text-[1.1rem] leading-[1.6] text-white/80">
              Fale com nossa equipe médica para entender o quadro atual e descobrir como a VidaLar pode estruturar o melhor plano de cuidado para a sua realidade.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
              <Button href="/contato" size="lg" className="w-full border-transparent bg-[#25D366] text-white hover:bg-[#20bd5a] sm:w-auto">
                Falar no WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 04 · Especialidades (interactive hover) ── */}
      <Section className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-start">
          <div className="space-y-6">
            <div className="overflow-hidden rounded-[2.2rem] shadow-frame">
              <div className="group relative aspect-[4/5]">
                <Image
                  src="/images/aferindo-senhora.webp"
                  alt="Enfermeira aferindo a pressão arterial de uma paciente idosa em casa."
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[80%_15%] transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-brand/10 mix-blend-multiply" />
              </div>
            </div>

            <Text
              as="span"
              size="small"
              className="inline-flex max-w-[48ch] items-start gap-3 text-sm leading-[1.75] text-copy/80"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-px w-8 shrink-0 bg-brand/40"
              />
              Cuidadores, técnicos de enfermagem, médicos, assistentes sociais,
              gerontólogos e terapeutas ocupacionais compõem a rede ampliada de
              apoio a cada plano.
            </Text>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <Heading
                level="h2"
                numeral="04"
                eyebrow="Equipe multidisciplinar"
                className="max-w-[20ch] text-[clamp(1.7rem,2.8vw,2.2rem)] font-semibold"
              >
                Seis especialidades que trabalham em conjunto no ambiente
                domiciliar.
              </Heading>
              <Text tone="muted" className="max-w-prose">
                Cada plano é construído com a combinação certa de profissionais
                para o momento do paciente. Abaixo, as áreas centrais que
                sustentam o cuidado da VidaLar no dia a dia.
              </Text>
            </div>

            <div className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
              {teamDisciplines.map((discipline, index) => (
                <article
                  key={discipline.title}
                  className="group/card relative space-y-2 border-t border-line/80 py-5 pl-4 transition-colors duration-400"
                >
                  {/* animated left accent line */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-0 top-3 w-[2.5px] origin-top scale-y-0 rounded-full bg-brand transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-y-100"
                  />
                  <div className="flex items-baseline justify-between gap-3">
                    <p
                      aria-hidden="true"
                      className="serif-numeral text-xs text-copy-muted/60"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brand/75">
                      {discipline.registry}
                    </p>
                  </div>
                  <h3 className="font-serif text-[1.35rem] font-light leading-[1.18] tracking-[-0.01em] text-copy transition-colors duration-400 group-hover/card:text-brand">
                    {discipline.title}
                  </h3>
                  <Text tone="muted" size="small" className="leading-[1.7]">
                    {discipline.description}
                  </Text>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <CommitmentBand
        numeral="05"
        eyebrow="Converse com a VidaLar"
        headline="Vamos entender o momento da sua família e o cuidado que faz sentido agora."
        description="Nossa equipe está disponível para ouvir o seu caso, apresentar nossos serviços e orientar com clareza sobre o formato de atendimento mais adequado."
        imageSrc={ctaMedia.src}
        imageAlt={ctaMedia.alt}
      />
    </>
  );
}
