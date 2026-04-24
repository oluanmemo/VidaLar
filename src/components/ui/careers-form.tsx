"use client";

import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { fieldClasses } from "@/components/ui/form-field";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { siteContact } from "@/lib/site-navigation";

type FormStatus = "idle" | "submitting" | "success";

export function CareersForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const formData = new FormData(event.currentTarget);
    const firstName = (formData.get("firstName") as string).trim();
    const lastName = (formData.get("lastName") as string).trim();
    const email = (formData.get("email") as string).trim();
    const phone = (formData.get("phone") as string).trim();
    const city = (formData.get("city") as string).trim();
    const state = (formData.get("state") as string).trim();
    const subject = (formData.get("subject") as string).trim();
    const message = (formData.get("message") as string).trim();

    const mailSubject = subject || `Candidatura – ${firstName} ${lastName}`;
    const mailBody = [
      `Nome: ${firstName} ${lastName}`,
      `E-mail: ${email}`,
      `Telefone: ${phone}`,
      ...(city || state ? [`Cidade/Estado: ${city}${state ? `, ${state}` : ""}`] : []),
      ``,
      `Assunto: ${subject || "Candidatura espontânea"}`,
      ``,
      `Mensagem:`,
      message,
      ``,
      `---`,
      `Lembre-se de anexar o currículo ao e-mail antes de enviar.`,
    ];

    const mailtoUrl = `mailto:${siteContact.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody.join("\n"))}`;

    window.location.href = mailtoUrl;
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="space-y-6 py-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand/10">
          <svg
            className="h-7 w-7 text-brand"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
            />
          </svg>
        </div>
        <div className="space-y-3">
          <Heading level="h3">
            E-mail sendo preparado!
          </Heading>
          <Text tone="muted" className="mx-auto max-w-md">
            O aplicativo de e-mail foi aberto com seus dados preenchidos.
            Lembre-se de <strong className="font-semibold text-copy">anexar seu currículo</strong> antes
            de enviar.
          </Text>
        </div>
        <div className="flex flex-col items-center gap-3">
          <Button
            href={`mailto:${siteContact.email}?subject=${encodeURIComponent("Candidatura – VidaLar Saúde")}`}
            variant="secondary"
          >
            Abrir e-mail novamente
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
    <div className="space-y-6">
      <div className="space-y-3">
        <Heading level="h3">Envie seu currículo</Heading>
        <Text tone="muted">
          Preencha os campos abaixo. Ao enviar, seu aplicativo de e-mail
          será aberto com os dados preenchidos. Você poderá anexar seu
          currículo antes de enviar.
        </Text>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
        aria-label="Formulário de candidatura para a VidaLar Saúde"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="career-firstName">
              <Text as="span" size="small" className="font-medium text-copy">
                Nome
              </Text>
            </label>
            <input
              id="career-firstName"
              name="firstName"
              autoComplete="given-name"
              type="text"
              placeholder="Seu primeiro nome"
              className={fieldClasses}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="career-lastName">
              <Text as="span" size="small" className="font-medium text-copy">
                Sobrenome
              </Text>
            </label>
            <input
              id="career-lastName"
              name="lastName"
              autoComplete="family-name"
              type="text"
              placeholder="Seu sobrenome"
              className={fieldClasses}
              required
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="career-email">
              <Text as="span" size="small" className="font-medium text-copy">
                E-mail
              </Text>
            </label>
            <input
              id="career-email"
              name="email"
              autoComplete="email"
              type="email"
              placeholder="voce@exemplo.com"
              className={fieldClasses}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="career-phone">
              <Text as="span" size="small" className="font-medium text-copy">
                Telefone
              </Text>
            </label>
            <input
              id="career-phone"
              name="phone"
              autoComplete="tel"
              type="tel"
              placeholder="(11) 99999-9999"
              className={fieldClasses}
              required
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="career-city">
              <Text as="span" size="small" className="font-medium text-copy">
                Cidade
              </Text>
            </label>
            <input
              id="career-city"
              name="city"
              autoComplete="address-level2"
              type="text"
              placeholder="São Paulo"
              className={fieldClasses}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="career-state">
              <Text as="span" size="small" className="font-medium text-copy">
                Estado
              </Text>
            </label>
            <input
              id="career-state"
              name="state"
              autoComplete="address-level1"
              type="text"
              placeholder="SP"
              className={fieldClasses}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="career-subject">
            <Text as="span" size="small" className="font-medium text-copy">
              Assunto
            </Text>
          </label>
          <input
            id="career-subject"
            name="subject"
            type="text"
            placeholder="Ex: Candidatura para cuidador, candidatura para enfermeiro..."
            className={fieldClasses}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="career-message">
            <Text as="span" size="small" className="font-medium text-copy">
              Mensagem
            </Text>
          </label>
          <textarea
            id="career-message"
            name="message"
            rows={5}
            placeholder="Conte brevemente sobre sua experiência e por que gostaria de trabalhar na VidaLar."
            className={fieldClasses}
            required
          />
        </div>

        <div className="rounded-2xl border border-brand/12 bg-brand/4 px-4 py-3">
          <Text size="small" tone="muted">
            💡 Ao clicar em enviar, seu aplicativo de e-mail será aberto. Lembre-se de
            {" "}<strong className="font-semibold text-copy">anexar seu currículo</strong>{" "}
            (.pdf ou .doc) antes de enviar.
          </Text>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <Text size="small" tone="muted" className="max-w-md">
            Você também pode enviar diretamente para{" "}
            <a
              href={siteContact.emailHref}
              className="font-semibold text-brand hover:text-clinical"
            >
              {siteContact.email}
            </a>
          </Text>
          <Button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Abrindo e-mail…" : "Enviar currículo"}
          </Button>
        </div>
      </form>
    </div>
  );
}
