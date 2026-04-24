import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { WhatsAppIcon } from "@/components/ui/icons/whatsapp";
import { siteContact } from "@/lib/site-navigation";
import { cn } from "@/lib/utils";

export type CommitmentBandProps = {
  className?: string;
  description: string;
  eyebrow?: string;
  headline: string;
  imageAlt?: string;
  imageSrc?: string;
  numeral?: string;
};

export function CommitmentBand({
  className,
  description,
  eyebrow = "Converse com a VidaLar",
  headline,
  imageAlt,
  imageSrc,
  numeral,
}: CommitmentBandProps) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-[#0d2026] text-[rgb(240_234_220_/_0.92)]",
        className,
      )}
    >
      {imageSrc ? (
        <>
          <Image
            src={imageSrc}
            alt={imageAlt ?? ""}
            fill
            sizes="100vw"
            className="absolute inset-0 -z-10 object-cover opacity-30"
            priority={false}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,rgba(13,32,38,0.96)_0%,rgba(13,32,38,0.82)_52%,rgba(13,32,38,0.6)_100%)]"
          />
        </>
      ) : null}

      <Container size="xl" className="py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
          <div className="max-w-[38rem] space-y-7">
            {numeral ? (
              <p
                aria-hidden="true"
                className="serif-numeral text-[1.4rem] leading-none text-[rgb(240_234_220_/_0.5)]"
              >
                {numeral}
              </p>
            ) : null}
            <p className="font-sans text-[length:var(--font-size-eyebrow)] leading-[var(--line-height-eyebrow)] uppercase tracking-[var(--tracking-eyebrow)] text-[rgb(240_234_220_/_0.62)]">
              {eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,4.2vw,3.4rem)] font-light leading-[1.08] tracking-[-0.02em] text-[rgb(240_234_220_/_0.98)]">
              {headline}
            </h2>
            <p className="max-w-[34rem] text-[length:var(--font-size-lead)] leading-[var(--line-height-lead)] text-[rgb(240_234_220_/_0.78)]">
              {description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end md:text-right">
            <Button
              href={siteContact.whatsAppHref}
              variant="whatsapp"
              size="lg"
              target="_blank"
              className="border-transparent bg-brand text-brand-foreground"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar com nossa equipe
            </Button>
            <a
              href={siteContact.phoneHref}
              className="inline-flex items-center gap-3 font-sans text-sm uppercase tracking-[0.16em] text-[rgb(240_234_220_/_0.72)] transition-colors hover:text-[rgb(240_234_220)]"
            >
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[rgb(240_234_220_/_0.45)]"
              />
              ou ligue {siteContact.phoneDisplay}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
