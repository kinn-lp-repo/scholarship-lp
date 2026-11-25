"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function AcademicForm() {
  const [checked, setChecked] = useState(false);
  return (
    <form id="academic-registration" className="pulse-form" aria-labelledby="registration-title"
      onChange={() => setChecked(false)}
      onSubmit={(event) => { event.preventDefault(); setChecked(true); }}>
      <div className="pulse-form-heading"><span className="pulse-label">Academic pathway</span><span className="pulse-status">Form preview</span></div>
      <h2 id="registration-title">Academic registration</h2>
      <p>Try the form before registration opens. Details entered here stay in your browser.</p>
      <div className="pulse-fields">
        <label>Student’s full name<input type="text" placeholder="Full name" required maxLength={120} pattern={String.raw`.*\S.*`} /></label>
        <label>Current grade<select required defaultValue=""><option value="" disabled>Select grade</option>{["V","VI","VII","VIII","IX","X"].map(grade => <option key={grade}>Grade {grade}</option>)}</select></label>
        <label className="wide">Current school<input type="text" required maxLength={160} placeholder="School name" pattern={String.raw`.*\S.*`} /></label>
        <label className="wide">Parent or guardian’s name<input type="text" required maxLength={120} placeholder="Full name" pattern={String.raw`.*\S.*`} /></label>
        <label>Mobile number<input type="tel" inputMode="tel" required pattern="[0-9]{10}" maxLength={10} title="Enter a 10-digit mobile number" placeholder="10-digit number" /></label>
        <label>Email address<input type="email" required maxLength={254} placeholder="name@example.com" /></label>
      </div>
      <label className="pulse-consent"><input required type="checkbox" /><span>I am the parent or guardian and have read the <a href="https://pallavimodelschools.org/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a>.</span></label>
      <button className="pulse-btn" type="submit">Check my details <ArrowRight size={16} aria-hidden /></button>
      <p role="status" className="pulse-feedback">{checked && "Your details pass the preview checks. Applications will open here later."}</p>
    </form>
  );
}
