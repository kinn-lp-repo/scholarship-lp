"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AlertCircle, ArrowRight, Check, ChevronDown, Compass, GraduationCap, Lock, Phone, Smile, User, type LucideIcon } from "lucide-react";
import type { SsStream } from "@/content/types";
import { findClass, streamCode } from "@/content/classes";
import { usePageInfo } from "@/components/lp/PageProvider";
import { useEnquiryForm, type FieldName, type Option } from "@/components/lp/useEnquiryForm";
import { STREAM_ICONS } from "./streamIcons";
import type { SsFormData } from "./formData";

type Props = {
  /** "hero": the Pick your stream card (stream chips, subjects and exams). "visit": the Book a campus visit card (day, time, stream select). */
  variant: "hero" | "visit";
  data: SsFormData;
};

/** Both cards ask for the parent (the lead gateway requires the parent's name), the student, the parent's mobile and the grade. */
const FIELDS: FieldName[] = ["parentName", "studentName", "phone", "classId"];

/** The next Saturday, Sunday and the Saturday after, as the visit card's day chips. */
function visitDays(now = new Date()) {
  const days: { weekday: string; date: string; key: string }[] = [];
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  while (days.length < 3) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 6 || d.getDay() === 0) {
      days.push({
        weekday: d.toLocaleDateString("en-IN", { weekday: "short" }),
        date: d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
        key: d.toISOString().slice(0, 10),
      });
    }
  }
  return days;
}

function Field({ id, label, error, className = "", children }: { id: string; label: string; error?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`ss-form__field ${error ? "ss-form__field--invalid" : ""} ${className}`}>
      <label htmlFor={id} className="ss-label">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="ss-form__field-error mt-1.5 flex items-start gap-1.5 text-[13px] leading-snug" role="alert">
          <AlertCircle className="ss-form__field-error-icon mt-px h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * The enquiry form in the Senior Secondary design (`ss-` classes, see
 * src/app/ss.css), on the shared useEnquiryForm hook: the lead, validation,
 * GTM events and thank-you page are the same as on every other page. The
 * stream the visitor picks narrows the Grade select to that stream's CRM
 * grades at this branch (Science, Commerce or Humanities); the curriculum is
 * pre-selected (CBSE) and not shown. The visit card's day and time chips are
 * shown as in the design but are not part of the lead.
 */
export function SsEnquiryForm({ variant, data }: Props) {
  const hero = variant === "hero";
  const id = hero ? "ss-hero-form" : "ss-visit-form";
  const page = usePageInfo();
  const streams = data.streams;
  const [stream, setStream] = useState<SsStream>(streams[0]);
  const days = useMemo(() => visitDays(), []);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState(0);

  const { status, setStatus, submitError, duplicate, values, errors, location, formRef, turnstileRef, f, aria, isComplete, classes, setValue, onBlur, onPhoneChange, onSubmit } = useEnquiryForm({
    id,
    source: hero ? "hero" : "cta",
    fields: FIELDS,
  });

  const inStream = (s: SsStream, o: Option) => s.codes.includes(streamCode(findClass(page.school, Number(o.value))?.className ?? ""));
  const streamClasses = classes.filter((o) => inStream(stream, o));

  function pickStream(next: SsStream) {
    setStream(next);
    // A grade picked for another stream no longer applies.
    if (values.classId && !classes.some((o) => o.value === values.classId && inStream(next, o))) setValue("classId", "");
  }

  if (status === "success") {
    return (
      <div className={`ss-form ss-form--${variant} ss-form--success`} role="status" aria-live="polite">
        <div className="ss-form__success-icon mb-4 flex h-12 w-12 items-center justify-center rounded-full">
          <Check className="ss-form__success-check h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="ss-form__title">{duplicate ? "We already have your details." : "Thank you. We have your details."}</h2>
        <p className="ss-form__success-text ss-form__subtitle">
          {duplicate
            ? "An enquiry with this mobile number is already with our admissions team. A counsellor will be in touch shortly."
            : "A senior school counsellor will call you back within one working day."}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="ss-form__again mt-5 text-sm font-semibold underline-offset-4 hover:underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  const { labels, placeholders } = data;
  const inputClass = (name: FieldName) => `ss-input ${errors[name] ? "ss-input--error" : ""}`;
  const textInput = (name: FieldName, Icon: LucideIcon, rest: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="ss-field">
      <Icon className="ss-field__icon" strokeWidth={1.75} aria-hidden="true" />
      <input id={f(name)} name={name} value={values[name]} onChange={(e) => setValue(name, e.target.value)} onBlur={onBlur} className={inputClass(name)} {...aria(name)} {...rest} />
    </div>
  );

  const streamPicker = hero ? (
    <div className="ss-form__streams mt-5">
      <div className={`ss-form__stream-options ss-form__stream-options--${streams.length} grid gap-1.5`} role="radiogroup" aria-label={labels.stream}>
        {streams.map((s) => {
          const Icon = STREAM_ICONS[s.key];
          const active = s.key === stream.key;
          return (
            <button key={s.key} type="button" role="radio" aria-checked={active} onClick={() => pickStream(s)} className={`ss-chip ${active ? "ss-chip--active" : ""}`}>
              <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              {s.short}
            </button>
          );
        })}
      </div>
      <dl className="ss-form__stream-info mt-3 grid grid-cols-2 gap-4 bg-ss-cream px-4 py-3.5 text-[14px] leading-snug">
        <div>
          <dt className="ss-caps text-[11px] text-ss-body">{data.hero.subjects}</dt>
          <dd className="mt-1 font-bold text-ss-ink">{stream.core}</dd>
        </div>
        <div>
          <dt className="ss-caps text-[11px] text-ss-body">{data.hero.exams}</dt>
          <dd className="mt-1 font-bold text-ss-ink">{stream.previewExams}</dd>
        </div>
      </dl>
    </div>
  ) : (
    <div className="ss-form__visit mt-5">
      <p className="ss-caps mb-2 text-ss-red-text">{data.visit.steps.day}</p>
      <div className="flex gap-2" role="radiogroup" aria-label="Day">
        {days.map((d, i) => (
          <button key={d.key} type="button" role="radio" aria-checked={i === day} onClick={() => setDay(i)} className={`ss-chip h-14 flex-col gap-0 ${i === day ? "ss-chip--active" : ""}`}>
            <span className="text-[14px] font-bold">{d.weekday}</span>
            <span className="text-[12px] font-normal text-ss-body">{d.date}</span>
          </button>
        ))}
      </div>
      <p className="ss-caps mt-5 mb-2 text-ss-red-text">{data.visit.steps.time}</p>
      <div className="flex gap-2" role="radiogroup" aria-label="Time">
        {data.visit.times.map((t, i) => (
          <button key={t} type="button" role="radio" aria-checked={i === time} onClick={() => setTime(i)} className={`ss-chip ${i === time ? "ss-chip--active" : ""}`}>
            {t}
          </button>
        ))}
      </div>
      <p className="ss-caps mt-5 text-ss-red-text">{data.visit.steps.details}</p>
    </div>
  );

  const streamId = f("stream");

  return (
    <form id={id} ref={formRef} onSubmit={onSubmit} noValidate className={`ss-form ss-form--${variant}`} aria-labelledby={f("title")}>
      <h2 id={f("title")} className="ss-form__title">
        {hero ? data.hero.title : data.visit.title}
      </h2>
      {hero && <p className="ss-form__subtitle">{data.hero.subtitle}</p>}
      {streamPicker}

      <div className="ss-form__grid mt-6 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2">
        <Field id={f("parentName")} label={labels.parentName} error={errors.parentName}>
          {textInput("parentName", User, { required: true, maxLength: 60, autoComplete: "name", placeholder: placeholders.parentName })}
        </Field>
        <Field id={f("studentName")} label={labels.studentName} error={errors.studentName}>
          {textInput("studentName", Smile, { required: true, maxLength: 60, autoComplete: "off", placeholder: placeholders.studentName })}
        </Field>
        <Field id={f("phone")} label={labels.phone} error={errors.phone}>
          {textInput("phone", Phone, { type: "tel", required: true, inputMode: "numeric", autoComplete: "tel-national", maxLength: 10, placeholder: placeholders.phone, onChange: onPhoneChange })}
        </Field>

        {/* The visit card picks the stream here; it narrows the grades and is not sent with the lead. */}
        {!hero && (
          <Field id={streamId} label={labels.stream}>
            <div className="ss-field">
              <Compass className="ss-field__icon" strokeWidth={1.75} aria-hidden="true" />
              <select id={streamId} name="stream" value={stream.key} onChange={(e) => pickStream(streams.find((s) => s.key === e.target.value) ?? streams[0])} className="ss-input ss-input--select">
                {streams.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="ss-field__chevron" strokeWidth={2} aria-hidden="true" />
            </div>
          </Field>
        )}

        <Field id={f("classId")} label={labels.classId} error={errors.classId} className={hero ? "" : "sm:col-span-2"}>
          <div className="ss-field">
            <GraduationCap className="ss-field__icon" strokeWidth={1.75} aria-hidden="true" />
            <select id={f("classId")} name="classId" value={values.classId} onChange={(e) => setValue("classId", e.target.value)} onBlur={onBlur} className={`${inputClass("classId")} ss-input--select`} {...aria("classId")} required>
              <option value="" disabled>
                {placeholders.classId}
              </option>
              {streamClasses.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown className="ss-field__chevron" strokeWidth={2} aria-hidden="true" />
          </div>
        </Field>

        {/* Hidden: locality (city), latitude and longitude, captured automatically only if the visitor allows location. */}
        <input type="hidden" name="leadLatitude" value={location?.latitude ?? ""} />
        <input type="hidden" name="leadLongitude" value={location?.longitude ?? ""} />
        <input type="hidden" name="leadCity" value={location?.city ?? ""} />
        {/* Honeypot: hidden from people, filled by bots. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="ss-form__honeypot hidden" aria-hidden="true" />
      </div>

      {/* Invisible Cloudflare Turnstile: runs on submit; shows a box only if Cloudflare needs a click. */}
      <div ref={turnstileRef} className="ss-form__turnstile lp-turnstile" />

      {status === "error" && (
        <p className="ss-form__error mt-4 rounded-lg px-3 py-2 text-sm" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={!isComplete || status === "submitting"}
        aria-disabled={!isComplete || status === "submitting"}
        title={isComplete ? undefined : "Fill in all the fields to continue"}
        className="ss-form__submit ss-btn ss-btn--primary"
      >
        {status === "submitting" ? "Sending…" : hero ? data.hero.button : data.visit.button}
        {status !== "submitting" && <ArrowRight className="ss-form__submit-icon h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />}
      </button>
      {!hero && (
        <p className="ss-form__note mt-4 flex items-start gap-2 text-[13px] leading-snug">
          <Lock className="ss-form__note-icon mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          {data.visit.note}
        </p>
      )}
    </form>
  );
}
