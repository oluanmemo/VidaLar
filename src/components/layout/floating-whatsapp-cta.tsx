"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { siteContact } from "@/lib/site-navigation";
import { cn } from "@/lib/utils";

export function FloatingWhatsAppCta() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setIsVisible(window.scrollY > 140);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden={!isVisible}
      className={cn(
        "pointer-events-none fixed z-40 transition duration-300 ease-out",
        "bottom-4 right-4 md:bottom-6 md:right-6",
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-4 opacity-0",
      )}
      style={{
        bottom: "max(1rem, calc(env(safe-area-inset-bottom) + 0.5rem))",
        right: "max(1rem, calc(env(safe-area-inset-right) + 0.5rem))",
      }}
    >
      <Button
        href={siteContact.whatsAppHref}
        target="_blank"
        variant="secondary"
        size="md"
        aria-label="Abrir conversa no WhatsApp da VidaLar Saúde"
        tabIndex={isVisible ? undefined : -1}
        className={cn(
          "pointer-events-auto min-h-8 gap-1.5 border-line/35 bg-[#f1ebdf]/58 px-1.5 py-1 text-[0.72rem] text-copy/70 shadow-[0_10px_22px_-22px_rgba(24,52,60,0.14)] before:bg-transparent before:opacity-0 hover:border-brand/14 hover:bg-[#f1ebdf]/78 hover:text-copy/90 hover:before:opacity-0 md:px-2",
          "opacity-90 focus-visible:ring-brand/20 focus-visible:ring-offset-0",
        )}
      >
        <span className="inline-flex h-5.5 w-5.5 items-center justify-center rounded-full bg-[#25D366]/7 text-[#1b9a4a]/70">
          <WhatsAppIcon className="h-3 w-3" />
        </span>
        <span className="hidden sm:inline">WhatsApp</span>
      </Button>
    </div>
  );
}
