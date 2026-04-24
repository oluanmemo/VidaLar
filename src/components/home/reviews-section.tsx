import Image from "next/image";
import { Star } from "lucide-react";

import { Heading } from "@/components/ui/heading";
import { AppIcon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import {
  featuredReviews,
  googleReviewsSection,
  historyMedia,
} from "@/lib/home-content";
import { siteContact } from "@/lib/site-navigation";

const portraitFrameStyle = { aspectRatio: "4 / 5" } as const;

function ReviewStars({ className }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-1 text-[#c28f2c] ${className ?? ""}`}
      aria-label="5 estrelas"
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <AppIcon
          key={index}
          icon={Star}
          size="sm"
          className="fill-current"
        />
      ))}
    </div>
  );
}

function GoogleLink({ className }: { className?: string }) {
  return (
    <div className={className}>
      <a
        href={siteContact.googleReviewsHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex flex-col items-start gap-1 transition duration-300 ease-out"
      >
        <div className="flex items-center gap-3 text-[0.95rem] font-semibold text-brand/90 group-hover:text-brand">
          <span
            aria-hidden="true"
            className="h-[1.5px] w-6 shrink-0 bg-brand/40 transition-colors group-hover:bg-brand"
          />
          <span>Ver avaliações no Google</span>
        </div>
        <span className="ml-9 text-[0.85rem] text-copy/60">
          Baseado em avaliações públicas
        </span>
      </a>
    </div>
  );
}

export function ReviewsSection() {
  const [mainReview, supportingReview] = featuredReviews;

  return (
    <Section
      id="avaliacoes"
      spacing="md"
      tone="bone"
      className="lg:flex lg:min-h-[calc(100svh-var(--header-offset))] lg:items-center lg:py-16"
    >
      <div className="grid gap-12 lg:gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
        {/* Left column: Editorial proof content */}
        <div className="flex flex-col space-y-10 lg:space-y-12 lg:pr-6">
          {/* Heading area with integrated rating */}
          <div className="space-y-6 reveal-soft">
            <div className="space-y-3 lg:space-y-4">
              <Heading
                level="h2"
                eyebrow={googleReviewsSection.eyebrow}
                className="max-w-[16ch]"
              >
                {googleReviewsSection.title}
              </Heading>
              
              <div className="inline-flex items-center gap-3 rounded-full border border-line-bone/85 bg-white/40 px-4 py-1.5 backdrop-blur-sm">
                <span className="font-sans text-[0.85rem] font-bold leading-none text-copy">5.0</span>
                <ReviewStars className="text-[#c28f2c] [&_svg]:size-3.5" />
                <span className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand/70">
                  no Google
                </span>
              </div>
            </div>
          </div>

          {/* Main featured quote */}
          <figure className="space-y-7 reveal-soft-delay-1">
            <blockquote className="font-serif leading-[1.2] tracking-[-0.02em]">
              <span className="relative -top-1 mr-2 text-[1.4em] leading-none text-copy/40 align-top">&ldquo;</span>
              <span className="text-[clamp(1.65rem,3.5vw,2.5rem)] font-light text-copy/85">
                {mainReview.excerpt.split('. ')[0]}.
              </span>
              <span className="mt-4 block text-[clamp(1.95rem,4.1vw,2.95rem)] font-semibold tracking-normal text-brand">
                {mainReview.excerpt.split('. ').slice(1).join('. ')}
              </span>
            </blockquote>

            <figcaption className="flex flex-col gap-1 pl-1 md:pl-2">
              <Text
                as="span"
                className="block text-[1.1rem] font-semibold tracking-[-0.01em] text-copy"
              >
                {mainReview.author}
              </Text>
              <Text tone="muted" className="text-[0.88rem]">
                {mainReview.context}
              </Text>
            </figcaption>
          </figure>

          {/* Call to action (Desktop) */}
          <GoogleLink className="hidden pt-2 reveal-soft-delay-2 pl-1 md:pl-2 lg:block" />
        </div>

        {/* Right column: Image composition */}
        <div className="relative mt-4 flex flex-col reveal-soft-delay-3 lg:mt-0 lg:block">
          {/* Floating tiny label */}
          <div className="absolute -top-5 right-4 z-20 hidden rounded-full border border-line-bone/85 bg-white/95 px-4 py-2 shadow-sm backdrop-blur-sm lg:block">
            <Text
              as="span"
              className="block text-[0.68rem] font-bold uppercase tracking-[0.15em] text-brand/80"
            >
              Cuidado reconhecido por famílias
            </Text>
          </div>

          {/* Main portrait image */}
          <div className="relative ml-auto w-[92%] overflow-hidden rounded-[2rem] shadow-frame image-reveal lg:w-[94%] lg:rounded-[2.5rem]">
            <div className="relative" style={portraitFrameStyle}>
              <Image
                src={historyMedia.src}
                alt={historyMedia.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover object-[54%_center]"
              />
            </div>
          </div>

          {/* Supporting quote card overlapping - repositioned to bottom right so it doesn't cover the face */}
          <figure className="relative z-10 -mt-20 ml-auto mr-2 w-[90%] -translate-x-2 -translate-y-2 rounded-[1.5rem] border border-line-bone/60 bg-white/95 p-6 shadow-[0_16px_48px_-16px_rgba(24,52,60,0.12)] backdrop-blur-sm lg:absolute lg:-right-6 lg:-bottom-6 lg:mt-0 lg:w-[85%] lg:max-w-[20rem] lg:-translate-x-2.5 lg:-translate-y-2 lg:p-7">
            <ReviewStars className="text-[#c28f2c] [&_svg]:size-3.5" />
            <blockquote className="mt-4 font-serif text-[1.05rem] font-light leading-[1.45] tracking-[-0.01em] text-copy/90">
              &ldquo;{supportingReview.excerpt}&rdquo;
            </blockquote>
            <figcaption className="mt-5 border-t border-line/50 pt-4">
              <Text
                as="span"
                className="block text-[0.88rem] font-semibold text-copy"
              >
                {supportingReview.author}
              </Text>
            </figcaption>
          </figure>
        </div>

        {/* Call to action (Mobile) */}
        <GoogleLink className="mt-8 reveal-soft-delay-4 pl-1 lg:hidden" />
      </div>
    </Section>
  );
}
