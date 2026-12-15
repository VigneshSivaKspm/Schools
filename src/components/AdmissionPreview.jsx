import React, { useEffect, useState } from 'react';
import { ShieldAlert, Info } from 'lucide-react';
import {
  ADMISSION_NOTICES,
  CAMPUS_VISIT_INTERESTS,
  DIVISION_GRADE_OPTIONS,
  SAMPLE_ACADEMIC_YEARS,
  TRANSPORTATION_PREFERENCES,
} from '../data/admissions';
import { PrimaryButton } from './PrimaryButton';

const DIVISIONS = Object.keys(DIVISION_GRADE_OPTIONS);

export function AdmissionPreview({ preselectedDivision }) {
  const [division, setDivision] = useState(DIVISIONS[0]);
  const [preferredGrade, setPreferredGrade] = useState(
    DIVISION_GRADE_OPTIONS[DIVISIONS[0]][0]
  );
  const [academicYear, setAcademicYear] = useState(SAMPLE_ACADEMIC_YEARS[0]);
  const [transportPref, setTransportPref] = useState(TRANSPORTATION_PREFERENCES[0]);
  const [visitInterest, setVisitInterest] = useState(CAMPUS_VISIT_INTERESTS[0]);
  const [previewShown, setPreviewShown] = useState(false);

  useEffect(() => {
    if (preselectedDivision && DIVISION_GRADE_OPTIONS[preselectedDivision]) {
      setDivision(preselectedDivision);
      setPreferredGrade(DIVISION_GRADE_OPTIONS[preselectedDivision][0]);
      setPreviewShown(false);
    }
  }, [preselectedDivision]);

  const gradeOptions = DIVISION_GRADE_OPTIONS[division] || [];

  const handleDivisionChange = (nextDivision) => {
    setDivision(nextDivision);
    const nextGrades = DIVISION_GRADE_OPTIONS[nextDivision] || [];
    setPreferredGrade(nextGrades[0] || '');
    setPreviewShown(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPreviewShown(true);
  };

  return (
    <div className="rounded-[24px] border border-[#DCE3ED] bg-white p-5 sm:p-8 elevated-card-shadow">
      {/* Mandatory Prominent Note Above Interface */}
      <div
        role="note"
        className="mb-6 flex items-start gap-3 rounded-xl border border-[#FFE08A] bg-[#FFF9EC] p-4 text-xs sm:text-sm font-bold text-[#14234A]"
      >
        <ShieldAlert
          className="mt-0.5 h-5 w-5 shrink-0 text-[#A86E08]"
          aria-hidden="true"
        />
        <span>{ADMISSION_NOTICES.demoHeaderWarning}</span>
      </div>

      <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#14234A]">
        School Admission Enquiry — Demo
      </h3>
      <p className="mt-1 text-sm text-[#596579]">
        Personal fields are locked placeholders for privacy protection. Select educational preference options below to preview the interface.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        {/* Non-Editable Privacy-Protected Personal Placeholder Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="demo-parent-name"
              className="block text-xs font-bold uppercase tracking-wider text-[#596579]"
            >
              Parent or Guardian Name
            </label>
            <input
              id="demo-parent-name"
              type="text"
              readOnly
              disabled
              value="Sample Parent Placeholder (Disabled)"
              aria-describedby="privacy-lock-note"
              className="mt-1.5 w-full rounded-xl border border-[#DCE3ED] bg-slate-100 px-3.5 py-2.5 text-sm text-[#596579] cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="demo-student-name"
              className="block text-xs font-bold uppercase tracking-wider text-[#596579]"
            >
              Student Name
            </label>
            <input
              id="demo-student-name"
              type="text"
              readOnly
              disabled
              value="Sample Learner Placeholder (Disabled)"
              aria-describedby="privacy-lock-note"
              className="mt-1.5 w-full rounded-xl border border-[#DCE3ED] bg-slate-100 px-3.5 py-2.5 text-sm text-[#596579] cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="demo-parent-phone"
              className="block text-xs font-bold uppercase tracking-wider text-[#596579]"
            >
              Parent Mobile Number
            </label>
            <input
              id="demo-parent-phone"
              type="text"
              readOnly
              disabled
              value="+91 XXXXX XXXXX (Disabled)"
              aria-describedby="privacy-lock-note"
              className="mt-1.5 w-full rounded-xl border border-[#DCE3ED] bg-slate-100 px-3.5 py-2.5 text-sm text-[#596579] cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="demo-parent-email"
              className="block text-xs font-bold uppercase tracking-wider text-[#596579]"
            >
              Parent Email Address
            </label>
            <input
              id="demo-parent-email"
              type="email"
              readOnly
              disabled
              value="parent@example.invalid (Disabled)"
              aria-describedby="privacy-lock-note"
              className="mt-1.5 w-full rounded-xl border border-[#DCE3ED] bg-slate-100 px-3.5 py-2.5 text-sm text-[#596579] cursor-not-allowed"
            />
          </div>
        </div>

        <p id="privacy-lock-note" className="text-[11px] font-medium text-[#596579]">
          Identity and contact inputs are intentionally disabled so no child or parent personal data can be entered.
        </p>

        {/* Interactive Predefined Educational Preferences */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <label
              htmlFor="demo-academic-division"
              className="block text-xs font-bold uppercase tracking-wider text-[#14234A]"
            >
              Academic Division
            </label>
            <select
              id="demo-academic-division"
              value={division}
              onChange={(e) => handleDivisionChange(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE3ED] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#14234A] focus:border-[#2349A8]"
            >
              {DIVISIONS.map((div) => (
                <option key={div} value={div}>
                  {div}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="demo-preferred-grade"
              className="block text-xs font-bold uppercase tracking-wider text-[#14234A]"
            >
              Preferred Grade
            </label>
            <select
              id="demo-preferred-grade"
              value={preferredGrade}
              onChange={(e) => {
                setPreferredGrade(e.target.value);
                setPreviewShown(false);
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE3ED] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#14234A] focus:border-[#2349A8]"
            >
              {gradeOptions.map((grade) => (
                <option key={grade} value={grade}>
                  {grade}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="demo-academic-year"
              className="block text-xs font-bold uppercase tracking-wider text-[#14234A]"
            >
              Sample Academic Year
            </label>
            <select
              id="demo-academic-year"
              value={academicYear}
              onChange={(e) => {
                setAcademicYear(e.target.value);
                setPreviewShown(false);
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE3ED] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#14234A] focus:border-[#2349A8]"
            >
              {SAMPLE_ACADEMIC_YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="demo-transportation-pref"
              className="block text-xs font-bold uppercase tracking-wider text-[#14234A]"
            >
              Transportation Preference
            </label>
            <select
              id="demo-transportation-pref"
              value={transportPref}
              onChange={(e) => {
                setTransportPref(e.target.value);
                setPreviewShown(false);
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE3ED] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#14234A] focus:border-[#2349A8]"
            >
              {TRANSPORTATION_PREFERENCES.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="demo-visit-interest"
            className="block text-xs font-bold uppercase tracking-wider text-[#14234A]"
          >
            Campus Visit Interest
          </label>
          <select
            id="demo-visit-interest"
            value={visitInterest}
            onChange={(e) => {
              setVisitInterest(e.target.value);
              setPreviewShown(false);
            }}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE3ED] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#14234A] focus:border-[#2349A8]"
          >
            {CAMPUS_VISIT_INTERESTS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="demo-additional-info"
            className="block text-xs font-bold uppercase tracking-wider text-[#596579]"
          >
            Additional Information (Visual Placeholder)
          </label>
          <textarea
            id="demo-additional-info"
            rows={2}
            readOnly
            disabled
            value="Non-editable demonstration placeholder — no text input or submission is recorded."
            className="mt-1.5 w-full rounded-xl border border-[#DCE3ED] bg-slate-100 px-3.5 py-2.5 text-sm text-[#596579] cursor-not-allowed resize-none"
          />
        </div>

        <div className="pt-2">
          <PrimaryButton type="submit" className="w-full sm:w-auto">
            Preview Admission Enquiry
          </PrimaryButton>
        </div>

        {previewShown && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 rounded-2xl border border-[#BDD4FA] bg-[#E8F2FF] p-4 sm:p-5 text-[#14234A] animate-subtle-fade"
          >
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#2349A8]" aria-hidden="true" />
              <div className="space-y-2 text-sm">
                <p className="font-bold">{ADMISSION_NOTICES.previewSubmitMessage}</p>
                <p className="text-xs text-[#596579]">
                  Selected demonstration preferences: <strong>{division}</strong> ({preferredGrade}) •{' '}
                  {academicYear} • {transportPref} • {visitInterest}
                </p>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
