import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { ctaMedia } from "@/lib/home-content";
import { siteContact } from "@/lib/site-navigation";

type ContactFact = {
  external?: boolean;
  href?: string;
  label: string;
  value: string;
};

const contactFacts: ContactFact[] = [
  {
    href: siteContact.emailHref,
    label: "E-mail",
    value: siteContact.email,
  },
  {
    label: "Atendimento",
    value: siteContact.availability,
  },
  {
    external: true,
    href: siteContact.mapsHref,
    label: "Base em Sao Paulo",
    value: "Liberdade, Sao Paulo - SP",
  },
];

export function ContactCtaSection() {
  return (
    <Section id="contato" spacing="md" tone="bone" className="lg:py-16">
      <div className="relative overflow-hidden rounded-[2.85rem] bg-ink text-white shadow-frame shadow-[0_48px_96px_-52px_rgba(13,32,38,0.36)]">
        <Image
          src={ctaMedia.src}
          alt={ctaMedia.alt}
          fill
          sizes="(min-width: 1280px) 76rem, 100vw"
          className="object-cover object-[56%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,32,38,0.26) 0%, rgba(13,32,38,0.54) 42%, rgba(13,32,38,0.94) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(13,32,38,0.9) 0%, rgba(13,32,38,0.78) 28%, rgba(13,32,38,0.46) 52%, rgba(13,32,38,0.18) 76%, rgba(13,32,38,0.08) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(9,23,28,0.04) 0%, rgba(9,23,28,0.28) 100%)",
          }}
        />

        <div className="relative px-6 py-12 sm:px-10 sm:py-14 lg:px-12 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,0.58fr)] lg:items-start">
            <div className="max-w-[35rem]">
              <div className="flex items-center gap-4 border-b border-white/12 pb-5 sm:pb-6">
                <span
                  aria-hidden="true"
                  className="h-px w-7 shrink-0 bg-white/20"
                />
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white/62">
                  Fale com nossa equipe
                </span>
              </div>

              <div className="mt-8 space-y-6">
                <h2 className="max-w-[13.5ch] font-serif text-[clamp(2.25rem,4.2vw,3.6rem)] font-light leading-[1.04] tracking-[-0.025em] text-white">
                  Receba orientacao personalizada para entender como a VidaLar
                  pode ajudar sua familia.
                </h2>

                <p className="max-w-[32rem] text-[1rem] leading-[1.82] text-white/78 sm:text-[1.03rem]">
                  Nossa equipe esta disponivel para ouvir seu caso, esclarecer
                  duvidas e orientar o melhor caminho com seguranca, presenca e
                  clareza no cuidado domiciliar.
                </p>
              </div>

              <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  href={siteContact.whatsAppHref}
                  target="_blank"
                  variant="whatsapp"
                  size="lg"
                  className="border-white/10 bg-[#25D366] text-white hover:bg-[#1ebe5d]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Falar no WhatsApp
                </Button>

                <a
                  href="/contato"
                  className="group inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-white/70 transition-colors hover:text-white"
                >
                  <span
                    aria-hidden="true"
                    className="h-px w-8 shrink-0 bg-white/34 transition-colors group-hover:bg-white/72"
                  />
                  ou prefira o formulario de contato
                </a>
              </div>
            </div>

            <div className="max-w-[19rem] lg:ml-auto lg:pt-4">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white/66">
                Central 24 horas
              </p>
              <a
                href={siteContact.phoneHref}
                className="mt-3 block text-[clamp(2.2rem,3.2vw,2.9rem)] font-semibold leading-none tracking-[-0.04em] text-white transition-colors hover:text-[#dff4f1]"
              >
                {siteContact.phoneDisplay}
              </a>
              <p className="mt-4 max-w-[17rem] text-sm leading-[1.75] text-white/76">
                O mesmo numero atende ligacoes e WhatsApp para agilizar o
                primeiro encaminhamento da familia.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-[1.7rem] bg-[rgba(9,23,28,0.42)] px-5 py-6 ring-1 ring-white/10 sm:px-6 lg:px-8">
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {contactFacts.map((fact) => (
                <div key={fact.label} className="min-w-0 space-y-2.5">
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/52">
                    {fact.label}
                  </dt>
                  <dd>
                    {fact.href ? (
                      <a
                        href={fact.href}
                        target={fact.external ? "_blank" : undefined}
                        rel={fact.external ? "noopener noreferrer" : undefined}
                        className="block break-words text-[0.98rem] font-semibold leading-[1.55] text-white/90 transition-colors hover:text-white"
                      >
                        {fact.value}
                      </a>
                    ) : (
                      <p className="text-[0.98rem] font-semibold leading-[1.55] text-white/90">
                        {fact.value}
                      </p>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </Section>
  );
}
