import { trustNumbers } from "@/lib/home-content";

export function TrustNumbersSection() {
  return (
    <section
      id="trust-numbers"
      className="relative z-10 bg-transparent pt-12 pb-6 sm:pt-16 sm:pb-8 lg:-mt-[clamp(2.75rem,5.5svh,3.5rem)] lg:pt-0 lg:pb-10"
    >
      <div className="mx-auto max-w-[var(--container-xl)] px-5 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[var(--radius-lg)] shadow-[0_22px_48px_-36px_rgba(24,52,60,0.28)]">
          <dl className="grid sm:grid-cols-3">
            {trustNumbers.facts.map((fact, index) => (
              <div
                key={fact.label}
                className={`px-6 py-7 sm:px-8 sm:py-8 ${
                  index === 0
                    ? "bg-ink text-white"
                    : "border-t border-line-bone/80 bg-panel-elevated sm:border-t-0 sm:border-l"
                }`}
              >
                <dt
                  aria-hidden="true"
                  className={`font-serif text-[clamp(3rem,5vw,4.2rem)] font-light leading-[0.94] tracking-[-0.03em] ${
                    index === 0 ? "text-[#8ed9cf]" : "text-ink"
                  }`}
                >
                  {fact.value}
                </dt>
                <dd className="mt-2.5 space-y-1">
                  <p
                    className={`text-[0.74rem] font-semibold uppercase tracking-[0.13em] ${
                      index === 0 ? "text-white/68" : "text-brand/82"
                    }`}
                  >
                    {fact.label}
                  </p>
                  <p
                    className={`text-[0.92rem] leading-[1.6] ${
                      index === 0 ? "text-white/55" : "text-copy/80"
                    }`}
                  >
                    {fact.note}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
