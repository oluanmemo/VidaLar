import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/ui/contact-form";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { WhatsAppIcon } from "@/components/ui/icons/whatsapp";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { contactReasons } from "@/lib/institutional-content";
import { createPageMetadata } from "@/lib/metadata";
import { siteContact } from "@/lib/site-navigation";

type ContactSignal = {
  icon: LucideIcon;
  label: string;
};

type ContactProof = ContactSignal & {
  description: string;
};

const contactSignals: ContactSignal[] = [
  {
    icon: Users,
    label: "Equipe multidisciplinar",
  },
  {
    icon: MapPin,
    label: "Capital, ABC e Grande São Paulo",
  },
];

const assistedContactProofs: ContactProof[] = [
  {
    description: "Cobertura organizada na capital, ABC e municípios próximos.",
    icon: MapPin,
    label: "Atendimento em toda Grande São Paulo",
  },
  {
    description: "Orientação com visão integrada para cada momento do paciente.",
    icon: Users,
    label: "Equipe multidisciplinar",
  },
  {
    description: "Central disponível para orientar o próximo passo da família.",
    icon: Clock,
    label: "Central 24 horas",
  },
];

export const metadata: Metadata = createPageMetadata({
  title: "Contato",
  description:
    "Entre em contato com a VidaLar Saúde para falar sobre home care, atendimento domiciliar, cuidador e soluções de saúde domiciliar em São Paulo. Central de atendimento 24 horas.",
  path: "/contato",
  keywords: [
    "contato home care São Paulo",
    "atendimento domiciliar contato",
    "cuidador São Paulo",
    "central 24 horas",
  ],
});

function ContactHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0d2026] pt-[calc(var(--header-offset)+1.35rem)] text-[rgb(246_243_236)] sm:pt-[calc(var(--header-offset)+1.55rem)] lg:flex lg:min-h-[calc(100svh-var(--header-offset)+1.35rem)] lg:items-end lg:pt-[calc(var(--header-offset)+0.45rem)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/cta-connection.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_38%] opacity-60"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,52,60,0.94)_0%,rgba(24,52,60,0.86)_34%,rgba(24,52,60,0.62)_58%,rgba(24,52,60,0.18)_100%)]" />
      </div>

      <Container size="xl" className="relative z-10 pb-10 md:pb-12 lg:pb-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.62fr)] lg:items-end lg:gap-12">
          <div className="max-w-[40rem] space-y-6">
            <Heading
              level="h1"
              eyebrow="Contato"
              eyebrowClassName="text-[rgb(173_214_221_/_0.88)]"
              className="max-w-[13ch] text-[2.55rem] leading-[0.98] text-[rgb(246_243_236)] sm:text-[clamp(3rem,7vw,5.15rem)] sm:leading-[0.95]"
            >
              Entenda com clareza qual cuidado faz sentido para sua família
              agora.
            </Heading>

            <Text
              size="lead"
              className="max-w-[36rem] text-[1.02rem] leading-[1.78] text-[rgb(235_229_220_/_0.82)]"
            >
              Nossa equipe entende o contexto do paciente, explica os próximos
              passos e indica o formato de atendimento mais adequado para cada
              rotina.
            </Text>

            <div className="space-y-4">
              <ul className="grid gap-4 sm:grid-cols-2">
                {contactSignals.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 border-l border-white/24 pl-4 text-sm text-[rgb(235_229_220_/_0.84)]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[rgb(173_214_221_/_0.92)]">
                      <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                    <span className="font-semibold uppercase tracking-[0.12em] leading-snug text-[0.72rem]">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[1.35rem] border border-white/12 bg-[rgba(246,243,236,0.08)] p-4 shadow-[0_28px_58px_-42px_rgba(0,0,0,0.58)] sm:rounded-[1.65rem] sm:p-5">
            <div className="space-y-5">
              <div className="space-y-2 border-b border-white/10 pb-4">
                <Text
                  as="span"
                  size="small"
                  className="block font-semibold uppercase tracking-[0.16em] text-[rgb(184_214_220_/_0.76)]"
                >
                  Central de atendimento
                </Text>
                <h2 className="max-w-[18ch] text-[1.35rem] font-semibold leading-[1.15] tracking-[-0.025em] text-[rgb(246_243_236)] sm:text-[1.55rem]">
                  Fale com a VidaLar pelo canal mais rápido.
                </h2>
              </div>

              <a
                href={siteContact.whatsAppHref}
                target="_blank"
                rel="noreferrer"
                className="group block rounded-[1.15rem] border border-[#25D366]/50 bg-[#25D366] p-4 text-[#082611] shadow-[0_18px_38px_rgba(34,197,94,0.24)] transition duration-300 ease-out hover:-translate-y-0.5 hover:border-[#31e576] hover:bg-[#31e576] hover:shadow-[0_24px_48px_rgba(34,197,94,0.3)] sm:rounded-[1.35rem] sm:p-5"
              >
                <div className="space-y-5">
                  <div className="flex items-start gap-3 sm:gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#082611]/12">
                      <WhatsAppIcon className="h-5 w-5" />
                    </span>

                    <div className="min-w-0 space-y-1.5">
                      <Text
                        as="span"
                        size="small"
                        className="block font-semibold uppercase tracking-[0.15em] text-[#0b3a1a]/82"
                      >
                        WhatsApp
                      </Text>
                      <p className="text-[1.18rem] font-semibold leading-[1.16] tracking-[-0.02em] sm:text-[1.55rem]">
                        Fale agora com nossa equipe
                      </p>
                      <p className="text-sm font-medium leading-[1.55] text-[#0b3a1a]/78">
                        Canal mais rápido para orientação inicial
                      </p>
                      <p className="pt-1 text-[1.15rem] font-semibold tracking-[-0.02em]">
                        {siteContact.whatsAppDisplay}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#0b3a1a]/18 bg-[#082611] px-5 py-3 text-center text-sm font-semibold text-white transition duration-300 group-hover:bg-[#0d3219] sm:w-fit">
                    <WhatsAppIcon className="h-4 w-4" />
                    Iniciar conversa no WhatsApp
                  </span>
                </div>
              </a>

              <div className="grid gap-3">
                <a
                  href={siteContact.phoneHref}
                  className="group flex items-start gap-3 rounded-[1.1rem] border border-white/10 px-4 py-3.5 transition duration-300 ease-out hover:border-white/18 hover:bg-white/[0.06]"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/8 text-[rgb(246_243_236)]">
                    <Phone className="h-4 w-4" strokeWidth={1.9} />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[0.95rem] font-semibold leading-[1.35] text-[rgb(246_243_236)]">
                      Prefere ligar?
                    </span>
                    <span className="block text-sm leading-[1.55] text-[rgb(235_229_220_/_0.7)]">
                      Central de atendimento 24h
                    </span>
                    <span className="mt-1 block text-[0.98rem] font-semibold leading-[1.35] text-[rgb(246_243_236)] transition-colors duration-300 group-hover:text-white">
                      {siteContact.phoneDisplay}
                    </span>
                  </span>
                </a>

                <a
                  href={siteContact.emailHref}
                  className="group flex items-start gap-3 rounded-[1.1rem] border border-white/10 px-4 py-3.5 transition duration-300 ease-out hover:border-white/18 hover:bg-white/[0.06]"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/8 text-[rgb(246_243_236)]">
                    <Mail className="h-4 w-4" strokeWidth={1.9} />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[0.95rem] font-semibold leading-[1.35] text-[rgb(246_243_236)]">
                      E-mail institucional
                    </span>
                    <span className="mt-1 block break-all text-sm font-medium leading-[1.45] text-[rgb(235_229_220_/_0.72)] transition-colors duration-300 group-hover:text-white">
                      {siteContact.email}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <Section spacing="sm" tone="muted" className="pt-10 md:pt-12 lg:pt-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div className="overflow-hidden rounded-[2.2rem] shadow-frame">
            <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="/images/enfermeira-cuidando-senhora.png"
                alt="Enfermeira acolhendo uma paciente idosa em atendimento domiciliar."
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="space-y-6">
            <Heading level="h2" numeral="01" eyebrow="Quando entrar em contato">
              Podemos ajudar desde a primeira orientação até a definição do
              formato de atendimento.
            </Heading>
            <Text tone="muted" className="max-w-xl">
              Se você ainda está entendendo a necessidade do paciente ou já
              sabe qual serviço procura, nossa equipe pode orientar esse
              processo com mais clareza.
            </Text>

            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {contactReasons.map((reason) => (
                <li key={reason} className="border-t border-line/80 pt-5">
                  <Text tone="muted" size="small" className="leading-[1.75]">
                    {reason}
                  </Text>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section spacing="md" className="pt-8 md:pt-12">
        <div className="relative overflow-hidden rounded-[1.65rem] border border-line/80 bg-[linear-gradient(135deg,rgb(255_255_255)_0%,rgb(247_242_232)_58%,rgb(236_243_243)_100%)] p-2.5 shadow-[0_34px_76px_-48px_rgba(24,52,60,0.28)] sm:rounded-[2.4rem] sm:p-4 lg:p-5">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(35,123,137,0.32),transparent)]"
          />
          <div className="grid gap-4 lg:grid-cols-[minmax(0,0.88fr)_minmax(420px,1.12fr)] lg:items-stretch">
            <div className="relative rounded-[1.35rem] border border-line/75 bg-white/[0.92] p-4 shadow-[0_28px_60px_-30px_rgba(24,52,60,0.18)] sm:rounded-[2rem] sm:p-8 lg:p-9">
              <ContactForm />
            </div>

            <div className="flex min-w-0 flex-col gap-4">
              <div className="relative overflow-hidden rounded-[1.35rem] border border-line/80 bg-[linear-gradient(135deg,rgb(232_242_241)_0%,rgb(255_255_255)_52%,rgb(224_236_236)_100%)] shadow-[0_32px_74px_-42px_rgba(24,52,60,0.24)] sm:rounded-[2rem]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(90deg,rgba(35,123,137,0.08)_1px,transparent_1px),linear-gradient(180deg,rgba(35,123,137,0.08)_1px,transparent_1px)] bg-[size:3rem_3rem]"
                />
                <iframe
                  title="Mapa da sede da VidaLar Saúde"
                  src={siteContact.mapsEmbedSrc}
                  className="relative z-10 h-[22rem] w-full border-0 opacity-[0.92] mix-blend-multiply sm:h-[32rem] lg:h-full lg:min-h-[34rem]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.3),transparent_34%),linear-gradient(180deg,rgba(13,32,38,0)_44%,rgba(13,32,38,0.16)_100%)]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 bg-[linear-gradient(180deg,rgba(13,32,38,0)_0%,rgba(13,32,38,0.78)_100%)] px-4 pb-4 pt-14 text-white sm:px-6 sm:pb-6 sm:pt-16">
                  <Text
                    as="span"
                    size="small"
                    className="block font-semibold uppercase tracking-[0.14em] text-white/70"
                  >
                    Localização
                  </Text>
                  <p className="mt-2 max-w-[28rem] text-lg font-semibold leading-[1.28] text-white sm:text-2xl">
                    Base física na Liberdade, em São Paulo, para reforçar
                    proximidade e confiança.
                  </p>
                </div>
              </div>

              <div className="rounded-[1.8rem] border border-line/80 bg-[rgba(255,255,255,0.72)] p-5 shadow-[0_22px_48px_-38px_rgba(24,52,60,0.22)] sm:p-6">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-[30rem] space-y-3">
                    <address className="not-italic text-base font-semibold leading-[1.7] text-copy">
                      {siteContact.addressLine1}
                      <br />
                      {siteContact.addressLine2}
                    </address>
                    <Text tone="muted" size="small" className="max-w-[32rem]">
                      Abra a rota no mapa quando quiser visualizar o trajeto.
                      Para orientação sobre atendimento, use o formulário ao
                      lado e fale pelo WhatsApp.
                    </Text>
                  </div>

                  <Button
                    href={siteContact.mapsHref}
                    target="_blank"
                    variant="secondary"
                    className="w-full sm:w-fit"
                  >
                    <MapPin className="h-4 w-4" />
                    Ver localização no mapa
                  </Button>
                </div>

                <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                  {assistedContactProofs.map(
                    ({ description, icon: Icon, label }) => (
                      <div
                        key={label}
                        className="rounded-[1.2rem] border border-line/70 bg-white/[0.78] p-4"
                      >
                        <dt className="flex items-center gap-2.5 text-sm font-semibold text-copy">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                            <Icon className="h-4 w-4" strokeWidth={2} />
                          </span>
                          {label}
                        </dt>
                        <dd className="mt-3 text-sm leading-[1.65] text-copy-muted">
                          {description}
                        </dd>
                      </div>
                    ),
                  )}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
