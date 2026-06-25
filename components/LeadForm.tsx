"use client";

import { useState } from "react";
import { cta } from "@/lib/content";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<"nome" | "email" | "whatsapp" | "objetivo", string>>;

const objetivos = [
  "Emagrecer com saúde",
  "Ganhar massa muscular",
  "Voltar a treinar com constância",
  "Melhorar condicionamento",
  "Outro",
];

function validate(data: {
  nome: string;
  email: string;
  whatsapp: string;
  objetivo: string;
}): Errors {
  const errors: Errors = {};
  if (data.nome.trim().length < 2) errors.nome = "Informe seu nome.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "E-mail inválido.";
  // Aceita números com 10–11 dígitos (DDD + número).
  if (data.whatsapp.replace(/\D/g, "").length < 10) errors.whatsapp = "WhatsApp inválido.";
  if (!data.objetivo) errors.objetivo = "Escolha um objetivo.";
  return errors;
}

export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      nome: (form.elements.namedItem("nome") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      whatsapp: (form.elements.namedItem("whatsapp") as HTMLInputElement).value,
      objetivo: (form.elements.namedItem("objetivo") as HTMLSelectElement).value,
    };

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("submitting");
    try {
      // ── INTEGRAÇÃO ──────────────────────────────────────────────
      // Troque este mock por um POST real (CRM, e-mail, webhook…).
      // Ex.: await fetch("/api/lead", { method: "POST", body: JSON.stringify(data) })
      console.log("Novo lead de avaliação:", data);
      await new Promise((r) => setTimeout(r, 900));
      // ────────────────────────────────────────────────────────────
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-cume/40 bg-cume/10 p-8 text-center"
      >
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-cume text-nevoa">
          ✓
        </span>
        <h3 className="mt-4 text-xl font-semibold text-nevoa">Recebido! Falta só combinar o horário.</h3>
        <p className="mt-2 text-nevoa/70">
          Vamos te chamar no WhatsApp em até 24h para agendar sua avaliação gratuita.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-semibold text-alvorada underline-offset-4 hover:underline"
        >
          Enviar outro contato
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Field label="Nome" name="nome" type="text" autoComplete="name" error={errors.nome} />
      <Field
        label="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        error={errors.email}
      />
      <Field
        label="WhatsApp"
        name="whatsapp"
        type="tel"
        autoComplete="tel"
        placeholder="(11) 90000-0000"
        error={errors.whatsapp}
      />

      <div>
        <label htmlFor="objetivo" className="mb-1.5 block text-sm font-medium text-nevoa/80">
          Seu objetivo principal
        </label>
        <select
          id="objetivo"
          name="objetivo"
          defaultValue=""
          aria-invalid={!!errors.objetivo}
          aria-describedby={errors.objetivo ? "objetivo-erro" : undefined}
          className="w-full rounded-xl border border-nevoa/20 bg-ardosia-claro px-4 py-3 text-nevoa outline-none focus:border-alvorada"
        >
          <option value="" disabled>
            Selecione…
          </option>
          {objetivos.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {errors.objetivo && (
          <p id="objetivo-erro" className="mt-1.5 text-sm text-alvorada">
            {errors.objetivo}
          </p>
        )}
      </div>

      <button type="submit" disabled={status === "submitting"} className="btn-primary w-full">
        {status === "submitting" ? "Enviando…" : cta.label}
      </button>

      {status === "error" && (
        <p role="alert" className="text-sm text-alvorada">
          Algo deu errado ao enviar. Tente novamente em instantes.
        </p>
      )}

      <p className="text-center text-xs text-nevoa/50">
        Seus dados são usados só para agendar a avaliação. Sem spam.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  error,
  autoComplete,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  error?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-nevoa/80">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-erro` : undefined}
        className="w-full rounded-xl border border-nevoa/20 bg-ardosia-claro px-4 py-3 text-nevoa placeholder:text-nevoa/35 outline-none focus:border-alvorada"
      />
      {error && (
        <p id={`${name}-erro`} className="mt-1.5 text-sm text-alvorada">
          {error}
        </p>
      )}
    </div>
  );
}
