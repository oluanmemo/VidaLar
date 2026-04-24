import type { ReactNode } from "react";

import { FloatingWhatsAppCta } from "@/components/layout/floating-whatsapp-cta";
import { cn } from "@/lib/utils";

type SiteShellProps = {
  children: ReactNode;
  footer?: ReactNode;
  header?: ReactNode;
  mainClassName?: string;
};

export function SiteShell({
  children,
  footer,
  header,
  mainClassName,
}: SiteShellProps) {
  return (
    <div className="min-h-screen bg-canvas text-copy">
      <div className="relative flex min-h-screen flex-col">
        {header ? <header className="fixed inset-x-0 top-0 z-50 shrink-0">{header}</header> : null}
        <main
          id="conteudo-principal"
          className={cn("relative flex-1", mainClassName)}
        >
          {children}
        </main>
        {footer ? <div className="shrink-0">{footer}</div> : null}
        <FloatingWhatsAppCta />
      </div>
    </div>
  );
}
