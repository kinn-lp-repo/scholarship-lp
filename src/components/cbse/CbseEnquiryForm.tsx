"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent, type ReactNode } from "react";
import { AlertCircle, ArrowRight, BookOpen, Check, ChevronDown, GraduationCap, Lock, Mail, Smile, User, type LucideIcon } from "lucide-react";
import { FORM } from "@/content/form";
import { classOptions, curriculumOptions } from "@/content/classes";
import { PROGRAMS } from "@/content/programs";
import { usePageInfo, type PageInfo } from "@/components/lp/PageProvider";
import { getAttribution, getVisitorLocation, type VisitorLocation } from "@/lib/geo";
import { handleApplyClick, handleFormSubmitClick } from "@/lib/gtm";

type Props = {
  id: string;
  title: string;
  subtitle: string;
  /** Where on the page the form sits; sent with the lead for attribution. */
  source: "hero" | "cta";
};

type Status = "idle" | "submitting" | "success" | "error";

type FieldName = "studentName" | "parentName" | "phone" | "email" | "curriculumId" | "classId";

type Values = Record<FieldName, string> & { countryCode: string };

type Option = { value: string; label: string };

const ORDER: FieldName[] = ["studentName", "parentName", "phone", "email", "curriculumId", "classId"];

/**
 * Where the lead is posted. The server build answers /api/enquiry itself; the
 * static export (npm run build:static) has no server, so set
 * NEXT_PUBLIC_ENQUIRY_ENDPOINT to a hosted copy of that route. Inlined at build time.
 */
const ENQUIRY_ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || "/api/enquiry";

/**
 * Blank form for a page. Every Pallavi page offers a single curriculum except
 * Senior Secondary at a branch that also runs Cambridge, so the curriculum is
 * usually pre-selected and the visitor only picks the grade. There is no
 * admission type: none of the branches has a residential facility.
 */
function initialValues(page: PageInfo): Values {
  return {
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    curriculumId: page.curriculumIds.length === 1 ? String(page.curriculumIds[0]) : "",
    classId: "",
    countryCode: FORM.countryCodes[0].code,
  };
}

const NAME_RE = /^[A-Za-z][A-Za-z .'-]*$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const INDIA_MOBILE_RE = /^[6-9]\d{9}$/;
const INTL_RE = /^\d{6,14}$/;

/** Returns an error message for one field, or "" when it is valid. */
export function validateField(name: FieldName, values: Values): string {
  const v = values[name].trim();
  switch (name) {
    case "studentName":
    case "parentName": {
      const label = name === "studentName" ? "student's" : "parent's";
      if (!v) return `Please enter the ${label} name.`;
      if (v.length < 2) return "Name must be at least 2 characters.";
      if (v.length > 60) return "Name must be 60 characters or fewer.";
      if (!NAME_RE.test(v)) return "Use letters, spaces, apostrophes or hyphens only.";
      return "";
    }
    case "phone": {
      if (!v) return "Please enter a phone number.";
      if (values.countryCode === "+91") {
        if (!/^\d+$/.test(v)) return "Use digits only.";
        if (v.length !== 10) return "Indian mobile numbers have 10 digits.";
        if (!INDIA_MOBILE_RE.test(v)) return "Indian mobile numbers start with 6, 7, 8 or 9.";
        return "";
      }
      if (!INTL_RE.test(v)) return "Enter 6 to 14 digits, without the country code.";
      return "";
    }
    case "email": {
      if (!v) return "Please enter an email address.";
      if (v.length > 120) return "Email must be 120 characters or fewer.";
      if (!EMAIL_RE.test(v)) return "Enter a valid email address, like name@email.com.";
      return "";
    }
    case "curriculumId":
      return v ? "" : "Please select a curriculum.";
    case "classId":
      if (!values.curriculumId) return "Select a curriculum first.";
      return v ? "" : "Please select a grade.";
  }
}

function Field({ id, label, error, hint, className = "", children }: { id: string; label: string; error?: string; hint?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`cbse-form__field ${error ? "cbse-form__field--invalid" : ""} ${className}`}>
      <label htmlFor={id} className="cbse-label">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="cbse-form__field-error mt-1.5 flex items-start gap-1.5 text-[13px] leading-snug text-red-700" role="alert">
          <AlertCircle className="cbse-form__field-error-icon mt-px h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="cbse-form__field-hint mt-1.5 text-[13px] leading-snug text-cbse-body/80">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function CbseEnquiryForm({ id, title, subtitle, source }: Props) {
  const page = usePageInfo();
  const program = PROGRAMS[page.program];
  const curricula: Option[] = curriculumOptions(page.curriculumIds);
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [duplicate, setDuplicate] = useState(false);
  const [values, setValues] = useState<Values>(() => initialValues(page));
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [location, setLocation] = useState<VisitorLocation | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const f = (name: string) => `${id}-${name}`;

  const isIndia = values.countryCode === "+91";
  // The submit button stays disabled until every field is valid.
  const isComplete = ORDER.every((name) => validateField(name, values) === "");
  const classes: Option[] = values.curriculumId ? classOptions(page.school, Number(values.curriculumId), program) : [];

  // Optional visitor location: the browser prompts once per page load; both forms share the answer.
  useEffect(() => {
    let alive = true;
    getVisitorLocation().then((loc) => {
      if (alive) setLocation(loc);
    });
    return () => {
      alive = false;
    };
  }, []);

  function setValue(name: keyof Values, value: string, dependents: FieldName[] = []) {
    setValues((prev) => {
      const next = { ...prev, [name]: value };
      for (const d of dependents) next[d] = "";
      // Re-validate live once a field has been touched, so errors clear as the user types.
      if (name !== "countryCode" && touched[name as FieldName]) {
        setErrors((e) => ({ ...e, [name]: validateField(name as FieldName, next) }));
      }
      if (name === "countryCode" && touched.phone) {
        setErrors((e) => ({ ...e, phone: validateField("phone", next) }));
      }
      for (const d of dependents) setErrors((e) => ({ ...e, [d]: undefined }));
      return next;
    });
  }

  function onBlur(e: FocusEvent<HTMLInputElement | HTMLSelectElement>) {
    const name = e.target.name as FieldName;
    if (!ORDER.includes(name)) return;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values) }));
  }

  function onPhoneChange(e: ChangeEvent<HTMLInputElement>) {
    // Digits only; strip anything else that gets typed or pasted.
    setValue("phone", e.target.value.replace(/\D/g, "").slice(0, isIndia ? 10 : 14));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<FieldName, string>> = {};
    for (const name of ORDER) {
      const msg = validateField(name, values);
      if (msg) nextErrors[name] = msg;
    }
    setErrors(nextErrors);
    setTouched(Object.fromEntries(ORDER.map((n) => [n, true])));
    const firstInvalid = ORDER.find((n) => nextErrors[n]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(f(firstInvalid))}`)?.focus();
      return;
    }

    setStatus("submitting");
    setSubmitError(null);
    try {
      const honeypot = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      const attribution = getAttribution();
      const res = await fetch(ENQUIRY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          leadLatitude: location?.latitude ?? "",
          leadLongitude: location?.longitude ?? "",
          leadCity: location?.city ?? "",
          utmSource: attribution.source,
          utmMedium: attribution.medium,
          utmCampaign: attribution.campaign,
          gclid: attribution.gclid,
          fbclid: attribution.fbclid,
          website: honeypot,
          source,
          school: page.school,
          program: page.program,
          page: window.location.href,
        }),
      });
      const json = (await res.json()) as { ok: boolean; duplicate?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong");
      setDuplicate(Boolean(json.duplicate));
      setStatus("success");
      // GTM: only after the API confirmed the lead; a failed submission pushes nothing.
      handleApplyClick("Registration Form");
      setValues(initialValues(page));
      setErrors({});
      setTouched({});
    } catch (err) {
      setStatus("error");
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please call us instead.");
    }
  }

  if (status === "success") {
    return (
      <div className="cbse-form cbse-form--success rounded-3xl bg-white p-8 shadow-cbse-card" role="status" aria-live="polite">
        <div className="cbse-form__success-icon mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-cbse-mint-200 text-cbse-green">
          <Check className="cbse-form__success-check h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="cbse-form__title cbse-display text-[26px] font-bold tracking-[-0.02em] text-cbse-ink">
          {duplicate ? "We already have your details." : "Thank you. We have your details."}
        </h2>
        <p className="cbse-form__success-text mt-2 text-base leading-relaxed text-cbse-body">
          {duplicate
            ? "An enquiry with this mobile number is already with our admissions team. A counsellor will be in touch shortly."
            : "A counsellor from the admissions team will call you back within one working day."}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="cbse-form__again mt-5 text-sm font-semibold text-cbse-green underline-offset-4 hover:underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputClass = (name: FieldName) => `cbse-input ${errors[name] ? "cbse-input--error" : ""}`;
  const aria = (name: FieldName) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${f(name)}-error` : undefined,
  });

  const textInput = (name: FieldName, Icon: LucideIcon, rest: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="cbse-field">
      <Icon className="cbse-field__icon" strokeWidth={1.75} aria-hidden="true" />
      <input id={f(name)} name={name} value={values[name]} onChange={(e) => setValue(name, e.target.value)} onBlur={onBlur} className={inputClass(name)} {...aria(name)} {...rest} />
    </div>
  );

  const selectInput = (name: FieldName, Icon: LucideIcon, options: readonly Option[], dependents: FieldName[] = [], rest: React.SelectHTMLAttributes<HTMLSelectElement> = {}) => (
    <div className="cbse-field">
      <Icon className="cbse-field__icon" strokeWidth={1.75} aria-hidden="true" />
      <select id={f(name)} name={name} value={values[name]} onChange={(e) => setValue(name, e.target.value, dependents)} onBlur={onBlur} className={`${inputClass(name)} cbse-input--select`} {...aria(name)} {...rest}>
        <option value="" disabled>
          Select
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

  return (
    <form id={id} ref={formRef} onSubmit={onSubmit} noValidate className="cbse-form rounded-3xl bg-white p-6 shadow-cbse-card sm:p-8" aria-labelledby={f("title")}>
      <h2 id={f("title")} className="cbse-form__title cbse-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-cbse-ink lg:text-[28px]">
        {title}
      </h2>
      <p className="cbse-form__subtitle mt-2 text-base leading-relaxed text-cbse-body">{subtitle}</p>

      <div className="cbse-form__grid mt-6 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2">
        <Field id={f("studentName")} label="Student Name" error={errors.studentName}>
          {textInput("studentName", Smile, { required: true, maxLength: 60, autoComplete: "off", placeholder: "Please enter details" })}
        </Field>
        <Field id={f("parentName")} label="Parent Name" error={errors.parentName}>
          {textInput("parentName", User, { required: true, maxLength: 60, autoComplete: "name", placeholder: "Please enter details" })}
        </Field>

        <Field id={f("phone")} label="Phone Number" error={errors.phone}>
          <div className={`cbse-form__phone cbse-phone ${errors.phone ? "cbse-phone--error" : ""}`}>
            <div className="cbse-phone__code">
              <select
                id={f("countryCode")}
                name="countryCode"
                aria-label="Country code"
                title={FORM.countryCodes.find((c) => c.code === values.countryCode)?.name}
                value={values.countryCode}
                onChange={(e) => setValue("countryCode", e.target.value)}
                className="cbse-phone__select"
              >
                {FORM.countryCodes.map((c) => (
                  <option key={c.code} value={c.code} label={c.code} title={c.name}>
                    {c.code}
                  </option>
                ))}
              </select>
              <ChevronDown className="cbse-phone__chevron" strokeWidth={2} aria-hidden="true" />
            </div>
            <input
              id={f("phone")}
              name="phone"
              type="tel"
              required
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={isIndia ? 10 : 14}
              value={values.phone}
              onChange={onPhoneChange}
              onBlur={onBlur}
              placeholder={isIndia ? "10-digit mobile" : "Phone number"}
              className="cbse-phone__number"
              {...aria("phone")}
            />
          </div>
        </Field>
        <Field id={f("email")} label="Email" error={errors.email}>
          {textInput("email", Mail, { type: "email", required: true, maxLength: 120, autoComplete: "email", placeholder: "Please enter details" })}
        </Field>

        <Field id={f("curriculumId")} label="Curriculum" error={errors.curriculumId}>
          {selectInput("curriculumId", BookOpen, curricula, ["classId"], { required: true })}
        </Field>
        <Field id={f("classId")} label="Admission for (Grade)" error={errors.classId} hint={!values.curriculumId ? "Select a curriculum first." : undefined}>
          {selectInput("classId", GraduationCap, classes, [], { required: true, disabled: !values.curriculumId })}
        </Field>

        {/* Hidden: locality (city), latitude and longitude, captured automatically only if the visitor allows location. */}
        <input type="hidden" name="leadLatitude" value={location?.latitude ?? ""} />
        <input type="hidden" name="leadLongitude" value={location?.longitude ?? ""} />
        <input type="hidden" name="leadCity" value={location?.city ?? ""} />
        {/* Honeypot: hidden from people, filled by bots. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="cbse-form__honeypot hidden" aria-hidden="true" />
      </div>

      {status === "error" && (
        <p className="cbse-form__error mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={!isComplete || status === "submitting"}
        aria-disabled={!isComplete || status === "submitting"}
        onClick={() => handleFormSubmitClick(FORM.button)}
        title={isComplete ? undefined : "Fill in all the fields to continue"}
        className="cbse-form__submit cbse-btn cbse-btn--primary mt-6 w-full"
      >
        {status === "submitting" ? "Sending…" : FORM.button}
        {status !== "submitting" && <ArrowRight className="cbse-form__submit-icon h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />}
      </button>
      <p className="cbse-form__note mt-4 flex items-start gap-2 text-[13px] leading-snug text-cbse-body">
        <Lock className="cbse-form__note-icon mt-0.5 h-4 w-4 shrink-0 text-cbse-ink" strokeWidth={1.75} aria-hidden="true" />
        {FORM.note}
      </p>
    </form>
  );
}
