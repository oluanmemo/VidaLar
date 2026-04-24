import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { emotionalTrustBand, emotionalTrustMedia } from "@/lib/home-content";
import { siteContact } from "@/lib/site-navigation";

const trustMinHeight = {
  minHeight: "clamp(34rem, calc(100svh - var(--header-offset)), 48rem)",
} as const;

export function EmotionalTrustSection() {
  return (
    <Section
      spacing="sm"
      tone="transparent"
      containerClassName="!max-w-none !px-0"
      className="!py-0"
    >
      <div
        className="parallax-bg relative overflow-hidden text-white"
        style={{
          ...trustMinHeight,
          backgroundImage: `url(${emotionalTrustMedia.src})`,
          backgroundPosition: "65% center",
          backgroundColor: "var(--color-deep)",
        }}
      >
        {/* Mobile overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,32,38,0.18) 0%, rgba(13,32,38,0.52) 44%, rgba(13,32,38,0.9) 100%)",
          }}
        />
        {/* Desktop overlay — strong left, image visible on right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(13,32,38,0.94) 0%, rgba(13,32,38,0.82) 30%, rgba(13,32,38,0.46) 56%, rgba(13,32,38,0.14) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,25,30,0.04) 0%, rgba(11,25,30,0.34) 100%)",
          }}
        />

        <div
          className="relative mx-auto flex max-w-[var(--container-xl)] items-end justify-start px-5 py-12 sm:px-6 sm:py-14 lg:items-center lg:justify-start lg:px-8 lg:py-20"
          style={trustMinHeight}
        >
          <div className="max-w-[30rem] space-y-5 reveal-up">
            <Text
              as="span"
              size="small"
              className="font-semibold uppercase tracking-[0.16em] text-white/66"
            >
              {emotionalTrustBand.eyebrow}
            </Text>
            <h2 className="max-w-[13ch] font-serif text-[clamp(2.8rem,5.5vw,4.5rem)] font-light leading-[1.04] tracking-[-0.02em] text-white">
              {emotionalTrustBand.title}
            </h2>
            <p className="max-w-[28rem] text-[1rem] leading-[1.82] text-white/82">
              {emotionalTrustBand.description}
            </p>
            <Button
              href={siteContact.whatsAppHref}
              target="_blank"
              variant="secondary"
              size="lg"
              className="border-white/18 bg-white/92 text-ink shadow-[0_24px_48px_-34px_rgba(0,0,0,0.42)] hover:border-white/28 hover:bg-white focus-visible:ring-white/55 focus-visible:ring-offset-0"
            >
              {emotionalTrustBand.ctaLabel}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
