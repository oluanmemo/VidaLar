import { Button } from "@/components/ui/button";
import { HeroVideoSlideshow } from "@/components/home/hero-video-slideshow";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { heroTrustSignals } from "@/lib/home-content";
import { siteContact } from "@/lib/site-navigation";

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden -mb-px">
      <div
        className="relative isolate overflow-hidden bg-ink text-white min-h-[clamp(35rem,calc(100svh-3.5rem),48rem)] lg:h-[100svh] lg:min-h-0"
      >
        <HeroVideoSlideshow />

        {/* Tonal anchor — radial weight from bottom-left creates depth and draws eye toward subject */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at -4% 108%, rgba(13,32,38,0.80) 0%, transparent 62%)",
          }}
        />

        {/* Mobile overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,32,38,0.50) 0%, rgba(13,32,38,0.62) 44%, rgba(13,32,38,0.97) 100%)",
          }}
        />

        {/* Desktop overlay — steeper contrast on text side, opens toward subject */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(108deg, rgba(13,32,38,0.97) 0%, rgba(13,32,38,0.92) 24%, rgba(13,32,38,0.68) 50%, rgba(13,32,38,0.22) 70%, rgba(13,32,38,0.05) 100%)",
          }}
        />

        {/* Signature depth layer — diffuse teal radial behind text block */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "radial-gradient(ellipse 60% 75% at 20% 58%, rgba(35,123,137,0.08) 0%, transparent 100%)",
          }}
        />

        <div
          className="relative mx-auto flex max-w-[var(--container-xl)] items-end px-5 pb-[3.25rem] pt-[calc(var(--header-offset)+1.25rem)] sm:px-6 sm:pb-[3.75rem] sm:pt-[calc(var(--header-offset)+1.45rem)] lg:h-[100svh] lg:min-h-0 lg:items-center lg:px-8 lg:pb-[5rem] lg:pt-[calc(var(--header-offset)+0.9rem)] min-h-[clamp(35rem,calc(100svh-3.5rem),48rem)]"
        >
          <div className="max-w-[38rem] lg:ml-20 xl:ml-24">
            {/* Eyebrow + headline — grouped tight */}
            <div className="space-y-3">
              <span className="inline-flex items-center gap-4 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/72 sm:text-[0.74rem]">
                <span aria-hidden="true" className="h-px w-16 bg-[#8ed9cf]/90" />
                Atendimento domiciliar em São Paulo
              </span>

              <h1 className="max-w-[12.8ch] text-balance font-serif font-light text-[clamp(2.85rem,5.45vw,4.95rem)] leading-[0.94] tracking-[-0.03em] text-white">
                Cuidado domiciliar com segurança, carinho e{" "}
                <br className="hidden sm:block" />
                <em className="italic text-[#b8e0db]">compromisso com a vida.</em>
              </h1>
            </div>

            {/* Body — deliberate gap from headline */}
            <p className="mt-5 max-w-[28rem] text-[1rem] leading-[1.72] text-white/80 sm:mt-6 sm:text-[1.02rem] lg:max-w-[30rem]">
              Equipe especializada, atendimento humanizado e suporte 24 horas
              para orientar sua família com clareza no cuidado domiciliar.
            </p>

            {/* Trust signals — wider breath before, stronger rule */}
            <ul className="mt-6 space-y-[0.55rem] border-l-[3px] border-[#8ed9cf]/45 pl-6 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white/90 sm:mt-7 sm:text-[0.74rem]">
              {heroTrustSignals.map((signal) => (
                <li key={signal.label}>{signal.label}</li>
              ))}
            </ul>

            {/* CTA — anchored below with deliberate spacing */}
            <div className="mt-6 flex flex-col items-start gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button
                href={siteContact.whatsAppHref}
                target="_blank"
                variant="whatsapp"
                size="lg"
                className="border-white/10 bg-[#25D366] text-white shadow-[0_32px_68px_-26px_rgba(7,46,33,0.60)] hover:bg-[#1ebe5d] focus-visible:ring-white/55 focus-visible:ring-offset-0"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Fale com nossa equipe
              </Button>

              <a
                href={siteContact.phoneHref}
                className="group inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white/76 transition-colors hover:text-white sm:text-[0.74rem]"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-white/28 transition-colors group-hover:bg-white/72"
                />
                ou ligue {siteContact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
