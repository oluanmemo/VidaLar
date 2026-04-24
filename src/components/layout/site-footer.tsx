import Link from "next/link";

import { SiteBrand } from "@/components/layout/site-brand";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { WhatsAppIcon } from "@/components/ui/icons/whatsapp";
import { footerNavigation, siteContact } from "@/lib/site-navigation";

export function SiteFooter() {
  return (
    <footer className="border-t border-line/80 bg-[linear-gradient(180deg,#f8f5ed_0%,#f1ebdf_58%,#ebe2d4_100%)]">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="border-b border-line/85 pb-14 sm:pb-16 lg:pb-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(18rem,0.72fr)] lg:items-end lg:gap-16">
            <div className="max-w-[44rem] space-y-7">
              <p className="font-serif text-[clamp(2.35rem,5vw,4.65rem)] font-light leading-[1.02] tracking-[-0.035em] text-ink">
                Cuidado com técnica.
                <br />
                <span className="text-brand">Presença com propósito.</span>
              </p>

              <p className="max-w-[34rem] text-[1.05rem] leading-[1.9] text-copy-muted">
                Atendimento domiciliar com escuta qualificada, equipe
                multidisciplinar e acompanhamento próximo para pacientes e
                famílias.
              </p>
            </div>

            <div className="flex flex-col items-start gap-5 lg:translate-y-2 lg:items-end lg:text-right">
              <p className="max-w-[23rem] font-serif text-[1.35rem] font-light italic leading-[1.35] tracking-[-0.01em] text-copy/90">
                Presença qualificada, cuidado estruturado e atenção contínua.
              </p>
              <Button
                href={siteContact.whatsAppHref}
                target="_blank"
                variant="primary"
                className="min-h-12 px-5 py-3 text-sm sm:px-6"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Falar com nossa equipe
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-12 pt-14 sm:pt-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.62fr)_minmax(0,0.88fr)] lg:gap-16 lg:pt-20">
          <div className="min-w-0 space-y-6">
            <Link href="/" aria-label="VidaLar Saúde" className="inline-flex">
              <SiteBrand className="w-[15.75rem] sm:w-[17.5rem]" />
            </Link>
            <p className="max-w-md text-[0.98rem] leading-[1.9] text-copy-muted">
              Cuidado domiciliar estruturado em São Paulo, com responsabilidade,
              dignidade e respeito à singularidade de cada paciente.
            </p>
          </div>

          <div className="min-w-0 space-y-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-copy/75">
              Navegação
            </h2>
            <nav aria-label="Links do rodapé">
              <ul className="space-y-3">
                {footerNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-copy-muted transition duration-300 ease-out hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/30"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="min-w-0 space-y-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-copy/75">
              Contato
            </h2>
            <address className="not-italic">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                    Central 24h
                  </p>
                  <a
                    href={siteContact.phoneHref}
                    className="font-serif text-[1.55rem] font-light leading-none tracking-[-0.02em] text-ink transition duration-300 ease-out hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/30"
                  >
                    {siteContact.phoneDisplay}
                  </a>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-copy-muted">WhatsApp direto</p>
                  <a
                    href={siteContact.whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-copy transition duration-300 ease-out hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/30"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-brand" />
                    Falar agora
                  </a>
                </div>

                <a
                  href={siteContact.emailHref}
                  className="inline-flex break-words text-sm text-copy-muted transition duration-300 ease-out hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/30"
                >
                  {siteContact.email}
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-14 grid gap-5 border-t border-line/85 pt-8 text-sm text-copy-muted md:grid-cols-[minmax(0,1fr)_auto] md:items-end lg:mt-16">
          <p className="max-w-[40rem]">
            © {new Date().getFullYear()} VidaLar Saúde. Todos os direitos
            reservados.
          </p>

          <div className="space-y-2 md:text-right">
            <p className="max-w-[46rem]">
              São Paulo — Atendimento domiciliar 24h
            </p>
            <p className="text-[0.875rem] leading-relaxed text-copy-muted/90">
              Design & desenvolvimento por{" "}
              <a
                href="https://oluanmedrado.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-copy transition duration-300 ease-out hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/30"
              >
                Luan Medrado
              </a>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
