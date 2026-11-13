"use client";

import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { ArrowRight, BookOpen, Check, ChevronDown, CircleAlert, GraduationCap, Lock, Mail, MapPin, Phone, PersonStanding, User, type LucideIcon } from "lucide-react";
import { useEnquiryForm, type FieldName, type Option } from "@/components/lp/useEnquiryForm";
import type { EyContent } from "@/content/types";

type Props = {
  id: string;
  /** Where on the page the form sits; sent with the lead for attribution. */
  source: "hero" | "cta";
  /**
   * Both layouts carry the same fields (parent's name, child's name, mobile,
   * email, curriculum where the branch has a choice, programme, campus).
   * "hero": the card under the hero copy, three fields across on desktop.
   * "visit": the "Come and see us play" card, two fields across.
   */
  layout: "hero" | "visit";
  title: string;
  subtitle?: string;
  button: string;
  note?: string;
  form: EyContent["form"];
};

const FIELDS: FieldName[] = ["parentName", "studentName", "phone", "email", "classId"];

function Field({ id, label, error, className = "", children }: { id: string; label: string; error?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`ey-form__field ${error ? "ey-form__field--invalid" : ""} ${className}`}>
      <label htmlFor={id} className="ey-label">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="ey-form__field-error mt-1.5 flex items-start gap-1.5 text-[13px] leading-snug text-red-700" role="alert">
          <CircleAlert className="mt-px h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export function EyEnquiryForm({ id, source, layout, title, subtitle, button, note, form }: Props) {
  const { status, setStatus, submitError, duplicate, values, errors, location, formRef, turnstileRef, f, aria, isComplete, showField, curricula, showCurriculum, classes, setValue, onBlur, onPhoneChange, onSubmit } =
    useEnquiryForm({ id, source, fields: FIELDS });
  // The Programme options are the branch's own Early Years classes from the CRM (Nursery / LKG / UKG, or PP1 / PP2 where the school uses those names).
  const programmes = classes;
  const hero = layout === "hero";

  if (status === "success") {
    return (
      <div className={`ey-form ey-form--success ey-form--${layout} rounded-[28px] bg-white p-7 shadow-ey-card lg:p-8`} role="status" aria-live="polite">
        <span className="ey-form__success-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ey-mint text-ey-green-dark">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="mt-4">
          <h2 className="ey-form__title ey-display text-[22px] leading-tight font-medium text-ey-ink">{duplicate ? "We already have your details." : "Thank you. We have your details."}</h2>
          <p className="ey-form__success-text mt-1.5 text-[15px] leading-relaxed text-ey-body">
            {duplicate ? "An enquiry with this mobile number is already with our admissions team." : "A counsellor will call you back within one working day."}{" "}
            <button type="button" onClick={() => setStatus("idle")} className="ey-form__again font-semibold text-ey-green underline-offset-4 hover:underline">
              Send another enquiry
            </button>
          </p>
        </div>
      </div>
    );
  }

  const inputClass = (name: FieldName) => `ey-input ${errors[name] ? "ey-input--error" : ""}`;
  const textInput = (name: FieldName, Icon: LucideIcon, rest: InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="ey-field">
      <Icon className="ey-field__icon" strokeWidth={1.6} aria-hidden="true" />
      <input id={f(name)} name={name} value={values[name]} onChange={(e) => setValue(name, e.target.value)} onBlur={onBlur} className={inputClass(name)} {...aria(name)} {...rest} />
    </div>
  );
  const selectInput = (name: FieldName, Icon: LucideIcon, options: readonly Option[], placeholder: string, dependents: FieldName[] = [], rest: SelectHTMLAttributes<HTMLSelectElement> = {}) => (
    <div className="ey-field">
      <Icon className="ey-field__icon" strokeWidth={1.6} aria-hidden="true" />
      <select id={f(name)} name={name} value={values[name]} onChange={(e) => setValue(name, e.target.value, dependents)} onBlur={onBlur} className={`${inputClass(name)} ey-input--select`} {...aria(name)} {...rest}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="ey-field__chevron" strokeWidth={2} aria-hidden="true" />
    </div>
  );
  /** A select with one fixed value, mirroring the design; not part of the lead. */
  const fixedSelect = (key: string, label: string, Icon: LucideIcon, value: string) => (
    <Field id={f(key)} label={label} className="max-lg:hidden">
      <div className="ey-field">
        <Icon className="ey-field__icon" strokeWidth={1.6} aria-hidden="true" />
        <select id={f(key)} defaultValue={value} className="ey-input ey-input--select">
          <option value={value}>{value}</option>
        </select>
        <ChevronDown className="ey-field__chevron" strokeWidth={2} aria-hidden="true" />
      </div>
    </Field>
  );

  return (
    <form
      id={id}
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className={`ey-form ey-form--${layout} rounded-[28px] bg-white shadow-ey-card ${hero ? "px-6 pt-[30px] pb-7 lg:px-7" : "px-6 pt-8 pb-7 lg:px-8 lg:pt-[42px] lg:pb-8"}`}
      aria-labelledby={f("title")}
    >
      <h2 id={f("title")} className={`ey-form__title ey-display font-medium text-ey-ink ${hero ? "text-[24px] leading-tight" : "text-[28px] leading-[1.15] lg:text-[30px]"}`}>
        {title}
      </h2>
      {subtitle && <p className="ey-form__subtitle mt-1 text-[15px] leading-relaxed text-ey-body">{subtitle}</p>}

      <div className={`ey-form__grid mt-6 grid gap-x-3 gap-y-4 sm:grid-cols-2 ${hero ? "lg:grid-cols-3 lg:gap-x-[11px]" : ""}`}>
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
        {/* Curriculum is asked only when the branch's Early Years classes sit under more than one curriculum; otherwise it is pre-selected and hidden. */}
        {showCurriculum && showField("curriculumId") && (
          <Field id={f("curriculumId")} label="Curriculum" error={errors.curriculumId}>
            {selectInput("curriculumId", BookOpen, curricula, "Select", ["classId"], { required: true })}
          </Field>
        )}
        {showField("classId") && (
        <Field id={f("classId")} label="Programme" error={errors.classId}>
          {selectInput("classId", GraduationCap, programmes, "Select", [], { required: true, disabled: !values.curriculumId })}
        </Field>
        )}
        {/* Campus is fixed per page and not sent with the lead; shown on desktop only (hidden on phones and tablets). */}
        {fixedSelect("campus", "Campus", MapPin, form.campus)}

        {/* Hidden: locality (city), latitude and longitude, captured automatically only if the visitor allows location. */}
        <input type="hidden" name="leadLatitude" value={location?.latitude ?? ""} />
        <input type="hidden" name="leadLongitude" value={location?.longitude ?? ""} />
        <input type="hidden" name="leadCity" value={location?.city ?? ""} />
        {/* Honeypot: hidden from people, filled by bots. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="ey-form__honeypot hidden" aria-hidden="true" />
      </div>

      {/* Invisible Cloudflare Turnstile: runs on submit; shows a box only if Cloudflare needs a click. */}
      <div ref={turnstileRef} className="ey-form__turnstile lp-turnstile" />

      {status === "error" && (
        <p className="ey-form__error mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={!isComplete || status === "submitting"}
        aria-disabled={!isComplete || status === "submitting"}
        title={isComplete ? undefined : "Fill in all the fields to continue"}
        className="ey-form__submit ey-btn ey-btn--primary mt-[18px] w-full text-[17px]"
      >
        {status === "submitting" ? "Sending…" : button}
        {status !== "submitting" && <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />}
      </button>
      {note && (
        <p className="ey-form__note mt-4 flex items-start gap-2 text-[13.5px] leading-snug text-ey-body">
          <Lock className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          {note}
        </p>
      )}
    </form>
  );
}
