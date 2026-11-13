"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { FORM } from "@/content/form";
import { classOptions, curriculumOptions, findClass } from "@/content/classes";
import { PROGRAMS } from "@/content/programs";
import { usePageInfo, type PageInfo } from "@/components/lp/PageProvider";
import { isAllowedEmailDomain } from "@/lib/emailDomains";
import { getAttribution, getVisitorLocation, type VisitorLocation } from "@/lib/geo";
import { inGradeRange, useGradeRange, type GradeRange } from "@/lib/gradeFilter";
import { formSubmittedData, trackFormSubmitted } from "@/lib/gtm";
import { rememberThankYou, thankYouPath } from "@/lib/thankYou";
import { submitLead } from "@/lib/submitLead";
import { TurnstileError, useTurnstile } from "@/components/lp/useTurnstile";

/**
 * State, validation and submission for the enquiry form, shared by every
 * programme's design (CbseEnquiryForm, CieEnquiryForm, EyEnquiryForm). Each
 * design renders its own markup around what this hook returns; the lead
 * payload, validation rules and GTM events stay identical on every page. The
 * lead goes to the lead gateway, which delivers it to the branch's CRM
 * (src/lib/submitLead.ts).
 *
 * The page (school + programme) decides the ids: the Curriculum options are
 * the branch's CRM curricula that have grades for this programme, and the
 * Grade options are that branch's CRM class ids (src/content/classes/<school>.ts).
 */

export type Status = "idle" | "submitting" | "success" | "error";

export type FieldName = "studentName" | "parentName" | "phone" | "email" | "curriculumId" | "classId";

export type Values = Record<FieldName, string> & { countryCode: string };

export type Option = { value: string; label: string };

export const ORDER: FieldName[] = ["studentName", "parentName", "phone", "email", "curriculumId", "classId"];

/*
 * Grade filter (?g=1to5, see src/lib/gradeFilter.ts): on top of the page's
 * own programme range, the Grade dropdown keeps only grades in range, and a
 * curriculum with no grade in range drops out. If the filter would leave a
 * dropdown empty, it shows the page's usual options instead, so a bad link
 * never blocks an enquiry.
 */

function narrow(options: Option[], range: GradeRange | null, keep: (o: Option) => boolean): Option[] {
  if (!range) return options;
  const kept = options.filter(keep);
  return kept.length ? kept : options;
}

function inRange(page: PageInfo, classOption: Option, range: GradeRange | null): boolean {
  return inGradeRange(findClass(page.school, Number(classOption.value))?.className ?? "", range);
}

function classesFor(page: PageInfo, curriculumId: string, range: GradeRange | null): Option[] {
  if (!curriculumId) return [];
  const all = classOptions(page.school, Number(curriculumId), PROGRAMS[page.program]);
  return narrow(all, range, (o) => inRange(page, o, range));
}

function curriculaFor(page: PageInfo, range: GradeRange | null): Option[] {
  const all = curriculumOptions(page.school, page.curriculumIds);
  return narrow(all, range, (c) => classOptions(page.school, Number(c.value), PROGRAMS[page.program]).some((o) => inRange(page, o, range)));
}

/** The page's default curriculum, unless the grade filter rules it out and leaves a single other one. */
function initialCurriculum(page: PageInfo, range: GradeRange | null): string {
  const curricula = curriculaFor(page, range);
  const preferred = page.defaultCurriculumId === null ? "" : String(page.defaultCurriculumId);
  if (curricula.some((c) => c.value === preferred)) return preferred;
  return curricula.length === 1 ? curricula[0].value : "";
}

/**
 * Blank form for a page. The curriculum starts on the page's default (its own
 * programme's curriculum at the branch); only Gandipet's pages, which offer
 * CBSE and Cambridge, show the Curriculum field at all. There is no admission
 * type field: none of the branches has a residential facility (the branch's
 * CRM admission type goes with the lead server-side).
 */
function initialValues(page: PageInfo, range: GradeRange | null): Values {
  return {
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    curriculumId: initialCurriculum(page, range),
    classId: "",
    countryCode: FORM.countryCodes[0].code,
  };
}

const VERIFY_FAILED = "We could not verify your browser. Please try again, or call us instead.";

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
      if (!isAllowedEmailDomain(v)) return "Given email domain is not allowed.";
      return "";
    }
    case "curriculumId":
      return v ? "" : "Please select a curriculum.";
    case "classId":
      if (!values.curriculumId) return "Select a curriculum first.";
      return v ? "" : "Please select a grade.";
  }
}

/**
 * `fields`: the fields this form shows and requires (default: all of ORDER).
 * Fields left out are not validated and go to the CRM empty; the CRM treats
 * the child's name and email as optional (the Early Years hero form asks for
 * the parent's name, mobile and programme only). The curriculum is always
 * validated: single-curriculum pages pre-select it.
 */
export function useEnquiryForm({ id, source, fields = ORDER }: { id: string; source: "hero" | "cta"; fields?: FieldName[] }) {
  const page = usePageInfo();
  const search = useSyncExternalStore(() => () => {}, () => window.location.search, () => "");
  const params = new URLSearchParams(search);
  const param = (key: string) => Array.from(params).find(([k]) => k.toLowerCase() === key)?.[1]?.trim().toLowerCase();
  const enabled = page.program !== "ss";
  const hideEmail = enabled && (param("email") ?? param("emal")) === "no";
  const hideParentName = enabled && param("parentname") === "no";
  const active = ORDER.filter((name) => (fields.includes(name) || name === "curriculumId") && !(name === "email" && hideEmail) && !(name === "parentName" && hideParentName));
  const gradeRange = useGradeRange();
  const curricula = curriculaFor(page, gradeRange);
  /** The Curriculum select is shown only when there is a choice (Gandipet); single-curriculum pages pre-select it. */
  const requested = enabled ? param("curriculum") : undefined;
  const lockedCurriculum = curricula.find((c) => c.value === requested || c.label.toLowerCase() === requested)?.value;
  const showCurriculum = curricula.length > 1 && !lockedCurriculum;
  const [step, setStep] = useState(0);
  const visibleFields = fields.filter((name) => !(name === "email" && hideEmail) && !(name === "parentName" && hideParentName) && (name !== "curriculumId" || showCurriculum));
  const stepped = (page.program === "cbse" || page.program === "cie") && visibleFields.length > 5;
  const contactFields: FieldName[] = ["parentName", "studentName", "phone", "email"];
  const showField = (name: FieldName) => !(name === "email" && hideEmail) && !(name === "parentName" && hideParentName) && (!stepped || (step === 0) === contactFields.includes(name));
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [duplicate, setDuplicate] = useState(false);
  const [values, setValues] = useState<Values>(() => initialValues(page, null));
  // The grade filter is only known after hydration; re-apply the pre-selected curriculum once it arrives.
  const [appliedRange, setAppliedRange] = useState<GradeRange | null>(null);
  if (gradeRange !== appliedRange || (lockedCurriculum && values.curriculumId !== lockedCurriculum)) {
    setAppliedRange(gradeRange);
    setValues((prev) => ({ ...prev, curriculumId: lockedCurriculum || initialCurriculum(page, gradeRange), classId: "" }));
  }
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [location, setLocation] = useState<VisitorLocation | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const turnstile = useTurnstile();
  const f = (name: string) => `${id}-${name}`;

  const isIndia = values.countryCode === "+91";
  // The submit button stays disabled until every field is valid.
  const stepComplete = active.filter((name) => contactFields.includes(name)).every((name) => validateField(name, values) === "");
  const isComplete = active.every((name) => validateField(name, values) === "");
  const classes = classesFor(page, values.curriculumId, gradeRange);

  // Optional visitor location: requested when the page is visited (LpBootstrap); every form on the page shares the answer and sends it in hidden fields.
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
    if (!active.includes(name)) return;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values) }));
  }

  function onPhoneChange(e: ChangeEvent<HTMLInputElement>) {
    // Digits only; strip anything else that gets typed or pasted.
    setValue("phone", e.target.value.replace(/\D/g, "").slice(0, isIndia ? 10 : 14));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (stepped && step === 0) return;
    const nextErrors: Partial<Record<FieldName, string>> = {};
    for (const name of active) {
      const msg = validateField(name, values);
      if (msg) nextErrors[name] = msg;
    }
    setErrors(nextErrors);
    setTouched(Object.fromEntries(active.map((n) => [n, true])));
    const firstInvalid = active.find((n) => nextErrors[n]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(f(firstInvalid))}`)?.focus();
      return;
    }

    setStatus("submitting");
    setSubmitError(null);
    try {
      // Honeypot: bots fill the hidden "website" field, people don't. Bots see a success and nothing is sent.
      const honeypot = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      const result = honeypot.trim()
        ? null
        : await submitLead({
            // Invisible Turnstile: runs the challenge now and returns a single-use token.
            turnstileToken: await turnstile.getToken(),
            school: page.school,
            program: page.program,
            source,
            studentName: values.studentName,
            parentName: hideParentName ? "parentname" : values.parentName,
            email: hideEmail ? "noemail@gmail.com" : values.email,
            countryCode: values.countryCode,
            phone: values.phone,
            curriculumId: Number(values.curriculumId),
            classId: Number(values.classId),
            attribution: getAttribution(),
            location,
          });
      if (result && !result.duplicate) {
        // GTM: <program>-pgosFormSubmitted (e.g. ey-pgosFormSubmitted) with the field values, only once the gateway accepted a
        // new lead; bots, failed submissions and numbers the CRM already has push nothing (they get the in-place message).
        const eventData = formRef.current ? formSubmittedData(formRef.current, { formId: id, source, program: page.program }) : { formId: id, program: page.program };
        // The thank-you page opens with a full page load, so GTM sees its URL, and pushes the event there.
        // The button keeps showing its sending state until the page changes.
        if (rememberThankYou({ school: page.school, program: page.program, eventData })) {
          window.location.assign(thankYouPath());
          return;
        }
        // Storage unavailable: confirm the lead in place, as before.
        trackFormSubmitted(page.program, eventData);
      }
      setDuplicate(result?.duplicate ?? false);
      setStatus("success");
      setValues(initialValues(page, gradeRange));
      setErrors({});
      setTouched({});
    } catch (err) {
      setStatus("error");
      if (err instanceof TurnstileError) {
        console.warn("[enquiry] turnstile:", err.message);
        setSubmitError(VERIFY_FAILED);
      } else {
        setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please call us instead.");
      }
    }
  }

  const aria = (name: FieldName) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${f(name)}-error` : undefined,
  });

  return {
    status,
    stepped, step, setStep, stepComplete, showField,
    setStatus,
    submitError,
    duplicate,
    values,
    errors,
    location,
    formRef,
    /** Attach to an empty <div> inside the form: the invisible Turnstile widget renders there. */
    turnstileRef: turnstile.containerRef,
    f,
    aria,
    isIndia,
    isComplete,
    curricula,
    showCurriculum,
    classes,
    setValue,
    onBlur,
    onPhoneChange,
    onSubmit,
  };
}
