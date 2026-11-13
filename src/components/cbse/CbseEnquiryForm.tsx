"use client";

import type { ReactNode } from "react";
import { AlertCircle, ArrowRight, Check, ChevronDown, GraduationCap, Lock, Mail, MapPin, Phone, Smile, User, type LucideIcon } from "lucide-react";
import { FORM } from "@/content/form";
import { useEnquiryForm, type FieldName, type Option } from "@/components/lp/useEnquiryForm";

type Props = {
  id: string;
  title: string;
  subtitle: string;
  /** Where on the page the form sits; sent with the lead for attribution. */
  source: "hero" | "cta";
  /** Grid columns for the fields: four per row in the wide card under the hero, two in the CTA card. */
  gridClass?: string;
  className?: string;
  /** Rendered after the subtitle (the "Limited seats" badge). */
  headerExtra?: ReactNode;
  /**
   * Display-only Campus select from the design, fixed per page and not part
   * of the lead (the branch is known from the page). There is no admission
   * type field: every Pallavi class is Non-Residential, sent server-side.
   */
  fixed?: { location: string };
  /**
   * Wide card only: on desktop the button sits in the grid's last row, filling
   * the cells left empty after the Grade and Campus fields, instead of on a
   * row of its own (the note then stands alone under the grid).
   */
  submitInGrid?: boolean;
};

function Field({ id, label, error, hint, className = "", children }: { id: string; label: string; error?: string; hint?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`cbse-form__field ${error ? "cbse-form__field--invalid" : ""} ${className}`}>
      <label htmlFor={id} className="cbse-label">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="cbse-form__field-error mt-1.5 flex items-start gap-1.5 text-[13px] leading-snug" role="alert">
          <AlertCircle className="cbse-form__field-error-icon mt-px h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="cbse-form__field-hint mt-1.5 text-[13px] leading-snug">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** A select with a single fixed value, mirroring the design; not submitted with the lead. Desktop only: hidden on phones and tablets. */
function FixedSelect({ id, label, value, icon: Icon, className = "" }: { id: string; label: string; value: string; icon: LucideIcon; className?: string }) {
  return (
    <Field id={id} label={label} className={`max-lg:hidden ${className}`}>
      <div className="cbse-field">
        <Icon className="cbse-field__icon" strokeWidth={1.75} aria-hidden="true" />
        <select id={id} defaultValue={value} className="cbse-input cbse-input--select">
          <option value={value}>{value}</option>
        </select>
        <ChevronDown className="cbse-field__chevron" strokeWidth={2} aria-hidden="true" />
      </div>
    </Field>
  );
}

/** The enquiry form in the CBSE design (fields, order and labels from the Figma file). */
export function CbseEnquiryForm({ id, title, subtitle, source, gridClass = "grid-cols-1 sm:grid-cols-2", className = "", headerExtra, fixed, submitInGrid = false }: Props) {
  const { status, setStatus, submitError, duplicate, values, errors, location, formRef, turnstileRef, f, aria, isComplete, stepped, step, setStep, stepComplete, showField, curricula, showCurriculum, classes, setValue, onBlur, onPhoneChange, onSubmit } =
    useEnquiryForm({ id, source });

  if (status === "success") {
    return (
      <div className={`cbse-form cbse-form--success ${className}`} role="status" aria-live="polite">
        <div className="cbse-form__success-icon mb-4 flex h-12 w-12 items-center justify-center rounded-full">
          <Check className="cbse-form__success-check h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="cbse-form__title">{duplicate ? "We already have your details." : "Thank you. We have your details."}</h2>
        <p className="cbse-form__success-text cbse-form__subtitle">
          {duplicate
            ? "An enquiry with this mobile number is already with our admissions team. A counsellor will be in touch shortly."
            : "A counsellor from the admissions team will call you back within one working day."}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="cbse-form__again mt-5 text-sm font-semibold underline-offset-4 hover:underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  // Pack visible fields in pairs; the final field fills an incomplete row.
  const displayedFields: FieldName[] = (["parentName", "studentName", "phone", "email", "curriculumId", "classId"] as FieldName[])
    .filter((name) => showField(name) && (name !== "curriculumId" || showCurriculum));
  const fieldLayout = (name: FieldName) => {
    if (displayedFields.at(-1) !== name) return "";
    if (source === "hero") return displayedFields.length % 2 === 1 ? "sm:col-span-2" : "";
    return !fixed && displayedFields.length % 2 === 1 ? "lg:col-span-2" : "";
  };

  const inputClass = (name: FieldName) => `cbse-input ${errors[name] ? "cbse-input--error" : ""}`;
  const textInput = (name: FieldName, Icon: LucideIcon, rest: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="cbse-field">
      <Icon className="cbse-field__icon" strokeWidth={1.75} aria-hidden="true" />
      <input id={f(name)} name={name} value={values[name]} onChange={(e) => setValue(name, e.target.value)} onBlur={onBlur} className={inputClass(name)} {...aria(name)} {...rest} />
    </div>
  );
  const selectInput = (name: FieldName, Icon: LucideIcon, placeholder: string, options: readonly Option[], dependents: FieldName[] = [], rest: React.SelectHTMLAttributes<HTMLSelectElement> = {}) => (
    <div className="cbse-field">
      <Icon className="cbse-field__icon" strokeWidth={1.75} aria-hidden="true" />
      <select id={f(name)} name={name} value={values[name]} onChange={(e) => setValue(name, e.target.value, dependents)} onBlur={onBlur} className={`${inputClass(name)} cbse-input--select`} {...aria(name)} {...rest}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="cbse-field__chevron" strokeWidth={2} aria-hidden="true" />
    </div>
  );

  const submitButton = (extraClass = "") => (
    <button
      type="submit"
      disabled={!isComplete || status === "submitting"}
      aria-disabled={!isComplete || status === "submitting"}
      title={isComplete ? undefined : "Fill in all the fields to continue"}
      className={`cbse-form__submit cbse-btn cbse-btn--primary ${extraClass}`}
    >
      {status === "submitting" ? "Sending…" : FORM.button}
      {status !== "submitting" && <ArrowRight className="cbse-form__submit-icon h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />}
    </button>
  );

  return (
    <form id={id} ref={formRef} onSubmit={onSubmit} noValidate className={`cbse-form ${className}`} aria-labelledby={f("title")}>
      <h2 id={f("title")} className="cbse-form__title">
        {title}
      </h2>
      <p className="cbse-form__subtitle">{subtitle}</p>
      {headerExtra}

      {stepped && <p className="mt-4 text-sm font-semibold" aria-live="polite">Step {step + 1} of 2 {" / "}{step === 0 ? "Contact details" : "Admission details"}</p>}
      <div className={`cbse-form__grid grid ${gridClass}`}>
        {showField("parentName") && (
        <Field className={fieldLayout("parentName")} id={f("parentName")} label="Parent’s name" error={errors.parentName}>
          {textInput("parentName", User, { required: true, maxLength: 60, autoComplete: "name", placeholder: "Full name" })}
        </Field>
        )}
        {showField("studentName") && (
        <Field className={fieldLayout("studentName")} id={f("studentName")} label="Child’s name" error={errors.studentName}>
          {textInput("studentName", Smile, { required: true, maxLength: 60, autoComplete: "off", placeholder: "Full name" })}
        </Field>
        )}
        {showField("phone") && (
        <Field className={fieldLayout("phone")} id={f("phone")} label="Mobile number" error={errors.phone}>
          {textInput("phone", Phone, { type: "tel", required: true, inputMode: "numeric", autoComplete: "tel-national", maxLength: 10, placeholder: "10-digit mobile", onChange: onPhoneChange })}
        </Field>
        )}
        {showField("email") && (
        <Field className={fieldLayout("email")} id={f("email")} label="Email ID" error={errors.email}>
          {textInput("email", Mail, { type: "email", required: true, maxLength: 120, autoComplete: "email", placeholder: "name@email.com" })}
        </Field>
        )}
        {/* Curriculum is asked only where the branch offers more than one (Gandipet: CBSE and Cambridge); elsewhere it is pre-selected and hidden. */}
        {showCurriculum && showField("curriculumId") && (
          <Field className={fieldLayout("curriculumId")} id={f("curriculumId")} label="Curriculum" error={errors.curriculumId}>
            {selectInput("curriculumId", GraduationCap, "Select curriculum", curricula, ["classId"], { required: true })}
          </Field>
        )}
        {showField("classId") && (
        <Field className={fieldLayout("classId")} id={f("classId")} label="Grade" error={errors.classId} hint={!values.curriculumId ? "Select a curriculum first." : undefined}>
          {selectInput("classId", GraduationCap, "Select grade", classes, [], { required: true, disabled: !values.curriculumId })}
        </Field>
        )}
        {fixed && source !== "hero" && <FixedSelect id={f("campus")} label="Campus" value={fixed.location} icon={MapPin} className={displayedFields.length % 2 === 0 ? "lg:col-span-2" : ""} />}

        {/* Wide card: the button fills the rest of the last row (two cells, or one when Curriculum is shown). */}
        {submitInGrid && !stepped && (
          <div className={`cbse-form__submit-cell hidden lg:flex lg:items-end lg:justify-end ${showCurriculum ? "lg:col-start-4" : "lg:col-span-2 lg:col-start-3"}`}>
            {submitButton("mt-0 w-auto px-[34px]")}
          </div>
        )}

        {/* Hidden: locality (city), latitude and longitude, captured automatically only if the visitor allows location. */}
        <input type="hidden" name="leadLatitude" value={location?.latitude ?? ""} />
        <input type="hidden" name="leadLongitude" value={location?.longitude ?? ""} />
        <input type="hidden" name="leadCity" value={location?.city ?? ""} />
        {/* Honeypot: hidden from people, filled by bots. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="cbse-form__honeypot hidden" aria-hidden="true" />
      </div>

      {/* Invisible Cloudflare Turnstile: runs on submit; shows a box only if Cloudflare needs a click. */}
      <div ref={turnstileRef} className="cbse-form__turnstile lp-turnstile" />

      {status === "error" && (
        <p className="cbse-form__error mt-4 rounded-lg px-3 py-2 text-sm" role="alert">
          {submitError}
        </p>
      )}

      {stepped && step === 0 ? <button type="button" disabled={!stepComplete} onClick={() => setStep(1)} className="cbse-form__submit cbse-btn cbse-btn--primary">Next</button> : submitButton(submitInGrid && !stepped ? "lg:hidden" : "")}
      {stepped && step > 0 && <button type="button" onClick={() => setStep(0)} className="mt-3 underline">Back to step 1</button>}
      <p className={`cbse-form__note flex items-start gap-2 ${submitInGrid ? "lg:ml-0" : ""}`}>
        <Lock className="cbse-form__note-icon mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        {FORM.note}
      </p>
    </form>
  );
}
