import Link from "next/link";
import React from "react";

import { SiteBrand } from "@/components/layout/site-brand";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { siteContact } from "@/lib/site-navigation";

export default function NotFound() {
  return (
    <SiteShell>
      <Section spacing="lg" tone="muted" className="min-h-[85vh] flex items-center justify-center">
        <div className="mx-auto w-full max-w-2xl text-center space-y-10">
          <Link href="/" aria-label="Voltar para a página inicial da VidaLar Saúde" className="inline-flex justify-center mb-8">
            <SiteBrand className="w-48 sm:w-56" />
          </Link>
          
          <div className="space-y-4">
            <Text
              as="span"
              size="small"
              className="inline-flex items-center font-semibold uppercase tracking-[0.14em] text-brand/82"
            >
              Erro 404
            </Text>
            
            <Heading level="h1" className="mx-auto max-w-[16ch]">
              Página não encontrada
            </Heading>
            
            <Text tone="muted" size="lead" className="mx-auto max-w-lg">
              A página que você está tentando acessar não existe ou foi movida. 
              Nossa equipe está disponível para orientar você no cuidado domiciliar.
            </Text>
          </div>
          
          <div className="flex flex-col justify-center gap-4 pt-6 sm:flex-row sm:flex-wrap">
            <Button href="/">
              Voltar para o início
            </Button>
            <Button href="/contato" variant="secondary">
              Falar com a equipe
            </Button>
          </div>
          
          <div className="pt-10 border-t border-line/80 mt-10">
            <Text size="small" tone="muted">
               Precisa de ajuda imediata? Ligue para nós: <a href={siteContact.phoneHref} className="font-semibold text-brand hover:text-clinical">{siteContact.phoneDisplay}</a>
            </Text>
          </div>
        </div>
      </Section>
    </SiteShell>
  );
}
