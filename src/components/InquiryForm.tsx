"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

type FormErrors = Partial<
  Record<
    "name" | "email" | "engagementType" | "location" | "budget" | "timeline" | "message",
    string
  >
>;

export function InquiryForm() {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [engagementType, setEngagementType] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = isEs
        ? "Por favor ingrese su nombre completo."
        : "Please enter your full name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = isEs
        ? "Por favor ingrese un correo electrónico válido."
        : "Please enter a valid work email address.";
    }
    if (!engagementType) {
      next.engagementType = isEs
        ? "Seleccione un tipo de servicio."
        : "Please select an engagement type.";
    }
    if (!location.trim()) {
      next.location = isEs
        ? "Ingrese la ciudad o país del proyecto."
        : "Please enter the project or training location.";
    }
    if (!budget) {
      next.budget = isEs
        ? "Seleccione un rango de presupuesto estimado."
        : "Please select an estimated budget range.";
    }
    if (!timeline) {
      next.timeline = isEs
        ? "Seleccione un plazo objetivo."
        : "Please select a target timeline.";
    }
    if (!message.trim() || message.trim().length < 5) {
      next.message = isEs
        ? "Por favor describa brevemente el alcance (mínimo 5 caracteres)."
        : "Please provide a brief summary (at least 5 characters).";
    }
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError("");
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          organization,
          engagementType,
          location,
          budget,
          timeline,
          message,
          website,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setServerError(
          data.error ||
            (isEs
              ? "No se pudo enviar el mensaje. Intente nuevamente o escriba a ELIAS@ELIASROBLES.COM."
              : "Could not send your inquiry. Please try again or email ELIAS@ELIASROBLES.COM.")
        );
        setSubmitting(false);
        return;
      }

      setSubmitting(false);
      setSubmitted(true);
    } catch {
      setServerError(
        isEs
          ? "Error de conexión al enviar. Por favor intente nuevamente."
          : "Network error while sending. Please try again."
      );
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-zinc-950 bg-zinc-50 p-8"
      >
        <p className="text-xs font-semibold tracking-[0.18em] text-zinc-600 uppercase">
          {isEs ? "Solicitud Recibida" : "Inquiry Received"}
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-zinc-950">
          {isEs ? `Gracias, ${name}.` : `Thank you, ${name}.`}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-700">
          {isEs
            ? `Su solicitud de ${engagementType} para ${location} ha sido registrada. El Dr. Elías Robles Fernández responde directamente en un día hábil. Para asuntos urgentes, escriba a `
            : `Your ${engagementType} inquiry for ${location} has been prepared. Dr. Elías Robles Fernández responds directly within one business day. For urgent matters, email `}
          <a
            href="mailto:ELIAS@ELIASROBLES.COM"
            className="font-semibold text-zinc-950 underline"
          >
            ELIAS@ELIASROBLES.COM
          </a>{" "}
          {isEs ? "o por WhatsApp (+966 56 8613551 / +506 88814955)." : "or message via WhatsApp (+966 56 8613551 / +506 88814955)."}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-6 border border-zinc-950 px-5 py-2.5 text-xs font-semibold tracking-wider text-zinc-950 uppercase transition-colors hover:bg-zinc-950 hover:text-white"
        >
          {isEs ? "Enviar Otra Consulta" : "Submit Another Inquiry"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="inquiry-website">Website</label>
        <input
          id="inquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="border border-red-700 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
        >
          {serverError}
        </div>
      )}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-name"
            className="block text-xs font-semibold tracking-wider text-zinc-950 uppercase"
          >
            {isEs ? "Nombre Completo *" : "Full Name *"}
          </label>
          <input
            id="inquiry-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "err-name" : undefined}
            className="mt-2 w-full border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
            placeholder="e.g. Tariq Al-Mansoor"
          />
          {errors.name && (
            <p id="err-name" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-email"
            className="block text-xs font-semibold tracking-wider text-zinc-950 uppercase"
          >
            {isEs ? "Correo Electrónico *" : "Work Email *"}
          </label>
          <input
            id="inquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            className="mt-2 w-full border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
            placeholder="name@organization.com"
          />
          {errors.email && (
            <p id="err-email" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-org"
            className="block text-xs font-semibold tracking-wider text-zinc-950 uppercase"
          >
            {isEs ? "Organización / Entidad" : "Organization / Entity"}
          </label>
          <input
            id="inquiry-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            className="mt-2 w-full border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
            placeholder={
              isEs
                ? "Empresa, Ministerio o Cliente Privado"
                : "Company, Ministry, or Private Client"
            }
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-type"
            className="block text-xs font-semibold tracking-wider text-zinc-950 uppercase"
          >
            {isEs ? "Tipo de Servicio *" : "Engagement Type *"}
          </label>
          <select
            id="inquiry-type"
            value={engagementType}
            onChange={(e) => setEngagementType(e.target.value)}
            aria-invalid={Boolean(errors.engagementType)}
            aria-describedby={errors.engagementType ? "err-type" : undefined}
            className="mt-2 w-full border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
          >
            <option value="">
              {isEs ? "Seleccione una disciplina..." : "Select a discipline..."}
            </option>
            <option value="Sustainable Architecture & BIM">
              {isEs
                ? "Arquitectura Regenerativa y BIM"
                : "Regenerative Architecture & BIM"}
            </option>
            <option value="Giga-Project Strategy & Lean Advisory">
              {isEs
                ? "Estrategia de Megaproyectos y Lean"
                : "Giga-Project Strategy & Lean Advisory"}
            </option>
            <option value="ESG, LEED, WELL or EDGE Certification">
              {isEs
                ? "Certificación ESG, LEED, WELL o EDGE"
                : "ESG, LEED, WELL or EDGE Certification"}
            </option>
            <option value="Corporate Training & Executive Workshop">
              {isEs
                ? "Formación Corporativa y Talleres Ejecutivos"
                : "Corporate Training & Executive Workshop"}
            </option>
          </select>
          {errors.engagementType && (
            <p id="err-type" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.engagementType}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div>
          <label
            htmlFor="inquiry-location"
            className="block text-xs font-semibold tracking-wider text-zinc-950 uppercase"
          >
            {isEs ? "Ciudad / País *" : "City / Country *"}
          </label>
          <input
            id="inquiry-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "err-location" : undefined}
            className="mt-2 w-full border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
            placeholder="e.g. Riyadh, KSA / San José, CR"
          />
          {errors.location && (
            <p id="err-location" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.location}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-budget"
            className="block text-xs font-semibold tracking-wider text-zinc-950 uppercase"
          >
            {isEs ? "Presupuesto Estimado *" : "Estimated Budget *"}
          </label>
          <select
            id="inquiry-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={errors.budget ? "err-budget" : undefined}
            className="mt-2 w-full border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
          >
            <option value="">
              {isEs ? "Seleccionar rango..." : "Select range..."}
            </option>
            <option value="Under $25,000">
              {isEs
                ? "Menos de $25,000 (Taller / Auditoría)"
                : "Under $25,000 (Workshop / Audit)"}
            </option>
            <option value="$25,000 – $100,000">$25,000 – $100,000</option>
            <option value="$100,000 – $500,000">$100,000 – $500,000</option>
            <option value="$500,000+">
              {isEs
                ? "$500,000+ (Diseño Integral / Megaproyecto)"
                : "$500,000+ (Full Design / Giga-Project)"}
            </option>
          </select>
          {errors.budget && (
            <p id="err-budget" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.budget}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-timeline"
            className="block text-xs font-semibold tracking-wider text-zinc-950 uppercase"
          >
            {isEs ? "Plazo Objetivo *" : "Target Timeline *"}
          </label>
          <select
            id="inquiry-timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            aria-invalid={Boolean(errors.timeline)}
            aria-describedby={errors.timeline ? "err-timeline" : undefined}
            className="mt-2 w-full border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
          >
            <option value="">
              {isEs ? "Seleccionar plazo..." : "Select timeline..."}
            </option>
            <option value="Immediate">
              {isEs ? "Inmediato (Próximos 30 días)" : "Immediate (Next 30 days)"}
            </option>
            <option value="1–3 Months">
              {isEs ? "1–3 Meses" : "1–3 Months"}
            </option>
            <option value="3–6 Months">
              {isEs ? "3–6 Meses" : "3–6 Months"}
            </option>
            <option value="6+ Months">
              {isEs
                ? "6+ Meses / Fase de Planificación"
                : "6+ Months / Planning Phase"}
            </option>
          </select>
          {errors.timeline && (
            <p id="err-timeline" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.timeline}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="inquiry-message"
          className="block text-xs font-semibold tracking-wider text-zinc-950 uppercase"
        >
          {isEs
            ? "Alcance del Proyecto u Objetivos de Formación *"
            : "Project Scope, Site or Training Objectives *"}
        </label>
        <textarea
          id="inquiry-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined}
          className="mt-2 w-full border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
          placeholder={
            isEs
              ? "Describa el área del sitio, tipología, metas de certificación o equipo a capacitar..."
              : "Describe your site area, typology, certification goals, or corporate training cohort..."
          }
        />
        {errors.message && (
          <p id="err-message" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-zinc-950 px-8 py-4 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-zinc-800 disabled:opacity-60 sm:w-auto"
      >
        {submitting
          ? isEs
            ? "Enviando..."
            : "Sending..."
          : isEs
            ? "Enviar Solicitud de Consulta"
            : "Submit Consultation Request"}
      </button>
    </form>
  );
}
