"use client";

import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { fieldClasses } from "@/components/ui/form-field";
import { Heading } from "@/components/ui/heading";
import { WhatsAppIcon } from "@/components/ui/icons/whatsapp";
import { Text } from "@/components/ui/text";
import { services } from "@/lib/services";
import { siteContact } from "@/lib/site-navigation";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success";

const contactFieldClasses = cn(
  fieldClasses,
  "min-h-13 border-line-bone/80 bg-white px-4 py-3.5 text-[0.95rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.78),0_12px_26px_-24px_rgba(24,52,60,0.28)] placeholder:text-copy-muted/50 focus:border-brand/50 focus:ring-brand/30",
);

const contactTextareaClasses = cn(
  contactFieldClasses,
  "min-h-[10rem] resize-y py-4",
);

const contactLabelClasses = "font-semibold text-copy";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const formData = new FormData(event.currentTarget);
    const name = (formData.get("name") as string).trim();
    const phone = (formData.get("phone") as string).trim();
    const email = (formData.get("email") as string).trim();
    const service = (formData.get("service") as string).trim();
    const message = (formData.get("message") as string).trim();

    const lines = [
      `Olá, gostaria de mais informações sobre os serviços da VidaLar Saúde.`,
      ``,
      `*Nome:* ${name}`,
      `*Telefone:* ${phone}`,
      `*E-mail:* ${email}`,
      ...(service ? [`*Serviço de interesse:* ${service}`] : []),
      ``,
      `*Mensagem:*`,
      message,
    ];

    const whatsAppUrl = `https://wa.me/551131713178?text=${encodeURIComponent(lines.join("\n"))}`;

    window.open(whatsAppUrl, "_blank");
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="space-y-6 py-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]/12">
          <WhatsAppIcon className="h-7 w-7 text-[#1b9a4a]" />
        </div>
        <div className="space-y-3">
          <Heading level="h3">
            Mensagem preparada!
          </Heading>
          <Text tone="muted" className="mx-auto max-w-md">
            Uma janela do WhatsApp foi aberta com os dados preenchidos.
            Basta enviar a mensagem para nossa equipe responder.
          </Text>
        </div>
        <div className="flex flex-col items-center gap-3">
          <Button
            href={siteContact.whatsAppHref}
            target="_blank"
            variant="whatsapp"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Abrir WhatsApp novamente
          </Button>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-sm font-semibold text-brand transition-colors hover:text-clinical"
          >
            Preencher novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <div className="space-y-3.5">
        <Text
          as="span"
          size="small"
          className="font-semibold uppercase tracking-[0.14em] text-brand"
        >
          Canal assistido
        </Text>
        <Heading level="h3">Conte seu caso. Nós orientamos você.</Heading>
        <Text tone="muted" className="max-w-[34rem]">
          Preencha os dados com calma. Ao enviar, o WhatsApp será aberto com
          sua mensagem organizada para a nossa equipe responder.
        </Text>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
        aria-describedby="contact-form-note contact-form-response"
        aria-label="Formulário de contato da VidaLar Saúde"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="contact-name">
              <Text
                as="span"
                size="small"
                className={contactLabelClasses}
              >
                Nome
              </Text>
            </label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              type="text"
              placeholder="Como podemos chamar você?"
              className={contactFieldClasses}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-phone">
              <Text
                as="span"
                size="small"
                className={contactLabelClasses}
              >
                Telefone
              </Text>
            </label>
            <input
              id="contact-phone"
              name="phone"
              autoComplete="tel"
              type="tel"
              placeholder="(11) 99999-9999"
              className={contactFieldClasses}
              required
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="contact-email">
              <Text
                as="span"
                size="small"
                className={contactLabelClasses}
              >
                E-mail
              </Text>
            </label>
            <input
              id="contact-email"
              name="email"
              autoComplete="email"
              type="email"
              placeholder="voce@exemplo.com"
              className={contactFieldClasses}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-service">
              <Text
                as="span"
                size="small"
                className={contactLabelClasses}
              >
                Serviço de interesse
              </Text>
            </label>
            <select
              id="contact-service"
              name="service"
              className={contactFieldClasses}
              defaultValue=""
            >
              <option value="" disabled>
                Selecione uma opção
              </option>
              {services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
              <option value="Outro">Outro atendimento</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-message">
            <Text
              as="span"
              size="small"
              className={contactLabelClasses}
            >
              Mensagem
            </Text>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Conte brevemente o momento do paciente e como podemos ajudar."
            className={contactTextareaClasses}
            required
          />
        </div>

        <div className="space-y-3 pt-1">
          <Button
            type="submit"
            disabled={status === "submitting"}
            className="min-h-14 w-full border-[#25D366] bg-[#25D366] px-6 text-[#0b2513] shadow-[0_20px_40px_rgba(34,197,94,0.22)] hover:-translate-y-0.5 hover:border-[#31e576] hover:bg-[#31e576] hover:text-[#0b2513] hover:shadow-[0_26px_52px_rgba(34,197,94,0.3)] focus-visible:ring-[#25D366]/55"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {status === "submitting"
              ? "Abrindo WhatsApp..."
              : "Enviar mensagem no WhatsApp"}
          </Button>

          <Text
            id="contact-form-response"
            size="small"
            className="font-semibold text-[#1a8d42]"
          >
            Resposta rápida via WhatsApp.
          </Text>

          <Text
            id="contact-form-note"
            size="small"
            tone="muted"
            className="max-w-[34rem]"
          >
            Ao clicar em enviar, o WhatsApp será aberto com sua mensagem
            pronta.
          </Text>
        </div>
      </form>
    </div>
  );
}
