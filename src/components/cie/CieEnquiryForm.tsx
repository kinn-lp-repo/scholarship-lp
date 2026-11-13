"use client";

import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { ArrowRight, BookOpen, Check, ChevronDown, CircleAlert, GraduationCap, Lock, Mail, MapPin, Phone, PersonStanding, User, type LucideIcon } from "lucide-react";
import { FORM } from "@/content/form";
import { useEnquiryForm, type FieldName, type Option } from "@/components/lp/useEnquiryForm";

type Props = {
  id: string;
  /** Where on the page the form sits; sent with the lead for attribution. */
  source: "hero" | "cta";
  title: string;
  subtitle: string;
  note: string;
  buttonLabel?: string;
  /**
   * Display-only Campus select from the design, fixed per page and not part
   * of the lead (the branch is known from the page). There is no admission
   * type field: every Pallavi class is Non-Residential, sent server-side.
   */
  fixed: { location: string };
  /**
   * "wide": the hero card, four columns on desktop with the note top right and the button on its own row.
   * "stacked": the CTA card, two columns with a full-width button and the note under it.
   */
  layout: "wide" | "stacked";
};

function Field({ id, label, error, hint, className = "", children }: { id: string; label: string; error?: string; hint?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`cie-form__field ${error ? "cie-form__field--invalid" : ""} ${className}`}>
      <label htmlFor={id} className="cie-label">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="cie-form__field-error mt-1.5 flex items-start gap-1.5 text-[13px] leading-snug text-red-700" role="alert">
          <CircleAlert className="cie-form__field-error-icon mt-px h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="cie-form__field-hint mt-1.5 text-[13px] leading-snug text-cie-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function CieEnquiryForm({ id, source, title, subtitle, note, buttonLabel, fixed, layout }: Props) {
  const { status, setStatus, submitError, duplicate, values, errors, location, formRef, turnstileRef, f, aria, isComplete, stepped, step, setStep, stepComplete, showField, curricula, showCurriculum, classes, setValue, onBlur, onPhoneChange, onSubmit } =
    useEnquiryForm({ id, source });
  const wide = layout === "wide";

  if (status === "success") {
    return (
      <div className={`cie-form cie-form--success cie-form--${layout} rounded-[32px] bg-white p-7 shadow-cie-card lg:p-8`} role="status" aria-live="polite">
        <div className="cie-form__success-icon mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-cie-mint-100 text-cie-teal">
          <Check className="cie-form__success-check h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="cie-form__title cie-h3">{duplicate ? "We already have your details." : "Thank you. We have your details."}</h2>
        <p className="cie-form__success-text mt-2 text-base leading-relaxed text-cie-body">
          {duplicate
            ? "An enquiry with this mobile number is already with our admissions team. A counsellor will be in touch shortly."
            : "A counsellor from the admissions team will call you back within one working day."}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="cie-form__again mt-5 text-sm font-semibold text-cie-teal underline-offset-4 hover:underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputClass = (name: FieldName) => `cie-input ${errors[name] ? "cie-input--error" : ""}`;

  const textInput = (name: FieldName, Icon: LucideIcon, rest: InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="cie-field">
      <Icon className="cie-field__icon" strokeWidth={1.75} aria-hidden="true" />
      <input id={f(name)} name={name} value={values[name]} onChange={(e) => setValue(name, e.target.value)} onBlur={onBlur} className={inputClass(name)} {...aria(name)} {...rest} />
    </div>
  );

  const selectInput = (name: FieldName, Icon: LucideIcon, options: readonly Option[], placeholder: string, dependents: FieldName[] = [], rest: SelectHTMLAttributes<HTMLSelectElement> = {}) => (
    <div className="cie-field">
      <Icon className="cie-field__icon" strokeWidth={1.75} aria-hidden="true" />
      <select id={f(name)} name={name} value={values[name]} onChange={(e) => setValue(name, e.target.value, dependents)} onBlur={onBlur} className={`${inputClass(name)} cie-input--select`} {...aria(name)} {...rest}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="cie-field__chevron" strokeWidth={2} aria-hidden="true" />
    </div>
  );

  const fixedSelect = (name: "campus", label: string, Icon: LucideIcon, value: string) => (
    <Field id={f(name)} label={label} className="max-lg:hidden">
      <div className="cie-field">
        <Icon className="cie-field__icon" strokeWidth={1.75} aria-hidden="true" />
        <select id={f(name)} defaultValue={value} className="cie-input cie-input--select">
          <option value={value}>{value}</option>
        </select>
        <ChevronDown className="cie-field__chevron" strokeWidth={2} aria-hidden="true" />
      </div>
    </Field>
  );

  const noteEl = (
    <p className={`cie-form__note flex items-start gap-2 text-[13px] leading-snug text-cie-body ${wide ? "lg:items-center lg:text-[13.5px]" : ""}`}>
      <Lock className="cie-form__note-icon mt-px h-4 w-4 shrink-0 text-cie-body lg:mt-0" strokeWidth={1.75} aria-hidden="true" />
      {note}
    </p>
  );

  const submit = (
    <button
      type="submit"
      disabled={!isComplete || status === "submitting"}
      aria-disabled={!isComplete || status === "submitting"}
      title={isComplete ? undefined : "Fill in all the fields to continue"}
      className={`cie-form__submit cie-btn cie-btn--red h-14 w-full text-[17px] ${wide ? "lg:h-[52px] lg:w-auto lg:px-[30px]" : ""}`}
    >
      {status === "submitting" ? "Sending…" : buttonLabel ?? FORM.button}
      {status !== "submitting" && <ArrowRight className="cie-form__submit-icon h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />}
    </button>
  );

  return (
    <form
      id={id}
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className={`cie-form cie-form--${layout} rounded-[28px] bg-white px-5 pt-6 pb-6 shadow-cie-card sm:px-7 lg:rounded-[32px] lg:px-8 ${wide ? "lg:pt-7 lg:pb-8" : "lg:pt-[30px] lg:pb-[30px]"}`}
      aria-labelledby={f("title")}
    >
      <div className={`cie-form__head ${wide ? "lg:flex lg:items-end lg:justify-between lg:gap-6" : ""}`}>
        <div>
          <h2 id={f("title")} className="cie-form__title cie-display text-[22px] leading-[1.25] font-extrabold tracking-[-0.03em] text-cie-ink lg:text-2xl">
            {title}
          </h2>
          <p className="cie-form__subtitle mt-1 text-[15px] leading-relaxed text-cie-body lg:text-base">{subtitle}</p>
        </div>
        {wide && !stepped && <div className="cie-form__note-top mt-4 lg:mt-0 lg:pb-1">{noteEl}</div>}
      </div>

      {stepped && <p className="mt-4 text-sm font-semibold" aria-live="polite">Step {step + 1} of 2 ? {step === 0 ? "Contact details" : "Admission details"}</p>}
      <div className={`cie-form__grid mt-5 grid grid-cols-1 gap-x-[14px] gap-y-4 sm:grid-cols-2 ${wide ? "lg:mt-5 lg:grid-cols-4" : "lg:mt-6"}`}>
        {showField("parentName") && (
        <Field id={f("parentName")} label="Parent's name" error={errors.parentName}>
          {textInput("parentName", User, { required: true, maxLength: 60, autoComplete: "name", placeholder: "Full name" })}
        </Field>
        )}
        {showField("studentName") && (
        <Field id={f("studentName")} label="Child's name" error={errors.studentName}>
          {textInput("studentName", PersonStanding, { required: true, maxLength: 60, autoComplete: "off", placeholder: "Full name" })}
        </Field>
        )}

        {showField("phone") && (
        <Field id={f("phone")} label="Mobile number" error={errors.phone}>
          {textInput("phone", Phone, { type: "tel", required: true, inputMode: "numeric", autoComplete: "tel-national", maxLength: 10, placeholder: "10-digit mobile", onChange: onPhoneChange })}
        </Field>
        )}
        {showField("email") && (
        <Field id={f("email")} label="Email ID" error={errors.email}>
          {textInput("email", Mail, { type: "email", required: true, maxLength: 120, autoComplete: "email", placeholder: "name@email.com" })}
        </Field>
        )}

        {/* Curriculum is asked only where the branch offers more than one (Gandipet: Cambridge and CBSE); elsewhere it is pre-selected and hidden. */}
        {showCurriculum && showField("curriculumId") && (
          <Field id={f("curriculumId")} label="Curriculum" error={errors.curriculumId}>
            {selectInput("curriculumId", BookOpen, curricula, "Select curriculum", ["classId"], { required: true })}
          </Field>
        )}
        {showField("classId") && (
        <Field id={f("classId")} label="Grade" error={errors.classId} hint={!values.curriculumId ? "Select a curriculum first." : undefined}>
          {selectInput("classId", GraduationCap, classes, "Select grade", [], { required: true, disabled: !values.curriculumId })}
        </Field>
        )}

        {/* The page belongs to one branch, so the campus is fixed; it is shown for reassurance (desktop only) and not sent. */}
        {fixedSelect("campus", "Campus", MapPin, fixed.location)}

        {/* Wide card: the button fills the rest of the second row (two cells, or one when Curriculum is shown) instead of a row of its own. */}
        {wide && !stepped && <div className={`cie-form__submit-cell hidden lg:flex lg:items-end lg:justify-end ${showCurriculum ? "lg:col-start-4" : "lg:col-span-2 lg:col-start-3"}`}>{submit}</div>}

        {/* Hidden: locality (city), latitude and longitude, captured automatically only if the visitor allows location. */}
        <input type="hidden" name="leadLatitude" value={location?.latitude ?? ""} />
        <input type="hidden" name="leadLongitude" value={location?.longitude ?? ""} />
        <input type="hidden" name="leadCity" value={location?.city ?? ""} />
        {/* Honeypot: hidden from people, filled by bots. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="cie-form__honeypot hidden" aria-hidden="true" />
      </div>

      {/* Invisible Cloudflare Turnstile: runs on submit; shows a box only if Cloudflare needs a click. */}
      <div ref={turnstileRef} className="cie-form__turnstile lp-turnstile" />

      {status === "error" && (
        <p className="cie-form__error mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {submitError}
        </p>
      )}

      <div className={`cie-form__footer mt-6 ${wide && !stepped ? "lg:hidden" : "lg:mt-[18px]"}`}>
        {stepped && step === 0 ? <button type="button" disabled={!stepComplete} onClick={() => setStep(1)} className="cie-btn cie-btn--red w-full">Next</button> : submit}
        {stepped && step > 0 && <button type="button" onClick={() => setStep(0)} className="mt-3 underline">Back to step 1</button>}
        {!wide && <div className="mt-4">{noteEl}</div>}
      </div>
    </form>
  );
}
