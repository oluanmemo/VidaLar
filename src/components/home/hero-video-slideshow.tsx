import type { CSSProperties } from "react";

import { heroMedia, heroVideoSlides } from "@/lib/home-content";

const cycleDuration = heroVideoSlides.reduce(
  (total, slide) => total + slide.duration,
  0,
);

function getSlideStyle(index: number): CSSProperties {
  const delay = heroVideoSlides
    .slice(0, index)
    .reduce((total, slide) => total + slide.duration, 0);

  return {
    "--hero-video-cycle": `${cycleDuration}s`,
    "--hero-video-delay": `${delay}s`,
  } as CSSProperties;
}

export function HeroVideoSlideshow() {
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {heroVideoSlides.map((slide, index) => {
          return (
            <video
              key={slide.src}
              src={slide.src}
              autoPlay
              muted
              playsInline
              preload={index === 0 ? "auto" : "metadata"}
              poster={heroMedia.src}
              loop
              className="hero-video-slide absolute inset-0 h-full w-full object-cover object-[65%_center] sm:object-[68%_center] lg:object-[72%_center]"
              style={getSlideStyle(index)}
            />
          );
        })}
      </div>

      <div className="pointer-events-none absolute inset-x-5 bottom-5 hidden lg:flex lg:justify-end">
        <div className="flex items-center gap-4 rounded-full border border-white/12 bg-[rgba(13,32,38,0.34)] px-4 py-3 text-white/78 shadow-[0_18px_50px_-30px_rgba(7,25,30,0.75)]">
          <span className="relative grid min-w-[11rem] text-[0.68rem] font-semibold uppercase tracking-[0.16em]">
            {heroVideoSlides.map((slide, index) => (
              <span
                key={slide.label}
                className="hero-video-label col-start-1 row-start-1"
                style={getSlideStyle(index)}
              >
                {slide.label}
              </span>
            ))}
          </span>
          <div className="flex items-center gap-2">
            {heroVideoSlides.map((slide, index) => (
              <span
                key={slide.src}
                className="hero-video-indicator h-1 rounded-full"
                style={getSlideStyle(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
