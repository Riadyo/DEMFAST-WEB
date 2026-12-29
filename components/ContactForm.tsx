"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { sendRequest, type ContactState } from "@/app/contact/actions";
import { company, formulas, type FormulaId } from "@/lib/content";

type Field = "nom" | "telephone" | "email" | "adresse";

const fields: { name: Field; label: string; type: string; autoComplete: string; required?: boolean }[] = [
  { name: "nom", label: "Nom ou raison sociale", type: "text", autoComplete: "name", required: true },
  { name: "telephone", label: "Téléphone", type: "tel", autoComplete: "tel", required: true },
  { name: "email", label: "Email (facultatif)", type: "email", autoComplete: "email" },
  { name: "adresse", label: "Adresse (facultatif)", type: "text", autoComplete: "street-address" },
];

const initial: ContactState = { status: "idle" };

export default function ContactForm({ formule }: { formule: FormulaId | "" }) {
  const [state, action, pending] = useActionState(sendRequest, initial);
  const form = useRef<HTMLFormElement>(null);
  const status = useRef<HTMLDivElement>(null);
  const errors = state.errors ?? {};

  useEffect(() => {
    if (state.status === "invalid")
      form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    if (state.status === "sent" || state.status === "failed") status.current?.focus();
  }, [state]);

  if (state.status === "sent")
    return (
      <div className="notice" ref={status} tabIndex={-1} role="status">
        <h2>Demande envoyée</h2>
        <p>
          Nous avons bien reçu votre demande de devis. Pour une réponse immédiate, appelez le{" "}
          <a href={company.phoneHref}>{company.phone}</a>.
        </p>
      </div>
    );

  const a11y = (name: keyof typeof errors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-erreur` : undefined,
  });

  const error = (name: keyof typeof errors) =>
    errors[name] && <p className="field__error" id={`${name}-erreur`}>{errors[name]}</p>;

  return (
    <form
      ref={form}
      className="form"
      action={action}
      noValidate
      // Envoi manuel : React viderait sinon les champs, même en cas d'erreur
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      {state.status === "failed" && (
        <div className="notice notice--error" ref={status} tabIndex={-1} role="alert">
          <p>
            Votre demande n’a pas pu être envoyée. Appelez le{" "}
            <a href={company.phoneHref}>{company.phone}</a> ou écrivez à{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
        </div>
      )}

      {fields.map((f) => (
        <div className="field" key={f.name}>
          <label htmlFor={f.name}>{f.label}</label>
          <input
            id={f.name}
            name={f.name}
            type={f.type}
            autoComplete={f.autoComplete}
            required={f.required}
            {...(f.name !== "adresse" && a11y(f.name))}
          />
          {f.name !== "adresse" && error(f.name)}
        </div>
      ))}

      <div className="field field--wide">
        <label htmlFor="formule">Formule</label>
        <select id="formule" name="formule" defaultValue={formule}>
          <option value="">Je ne sais pas encore</option>
          {formulas.map((f) => (
            <option key={f.id} value={f.id}>{f.name} : {f.promise.toLowerCase()}</option>
          ))}
        </select>
      </div>

      <div className="field field--wide">
        <label htmlFor="message">Votre déménagement</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Ville de départ, ville d’arrivée, date souhaitée, volume approximatif"
          {...a11y("message")}
        />
        {error("message")}
      </div>

      <div className="form__trap" aria-hidden="true">
        <label htmlFor="site_web">Ne pas remplir</label>
        <input id="site_web" name="site_web" tabIndex={-1} autoComplete="off" />
      </div>

      <button className="btn" disabled={pending}>
        {pending ? "Envoi en cours" : "Envoyer la demande"}
      </button>
    </form>
  );
}
