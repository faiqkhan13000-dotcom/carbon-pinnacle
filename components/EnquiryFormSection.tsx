"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { SERVICES } from "@/lib/services";

interface EnquiryFormSectionProps {
  selectedServiceId: string | null;
  onServiceSelect: (serviceId: string) => void;
}

interface FormFields {
  fullName: string;
  businessName: string;
  workEmail: string;
  phone: string;
  serviceId: string;
  tenderDeadline: string;
  requirements: string;
  fileName: string;
  privacyAgreed: boolean;
}

interface FormErrors {
  fullName?: string;
  businessName?: string;
  workEmail?: string;
  privacyAgreed?: string;
  general?: string;
}

export default function EnquiryFormSection({
  selectedServiceId,
  onServiceSelect,
}: EnquiryFormSectionProps) {
  const [formData, setFormData] = useState<FormFields>({
    fullName: "",
    businessName: "",
    workEmail: "",
    phone: "",
    serviceId: selectedServiceId || "CARBON_FOOTPRINT",
    tenderDeadline: "",
    requirements: "",
    fileName: "",
    privacyAgreed: false,
  });

  const [prevServiceProp, setPrevServiceProp] = useState(selectedServiceId);

  // Sync prop changes during render without cascading effects
  if (selectedServiceId && selectedServiceId !== prevServiceProp) {
    setPrevServiceProp(selectedServiceId);
    setFormData((prev) => ({ ...prev, serviceId: selectedServiceId }));
  }

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const validate = (): boolean => {
    const errs: FormErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = "Please enter your full name (minimum 2 characters).";
    }

    if (!formData.businessName.trim() || formData.businessName.trim().length < 2) {
      errs.businessName = "Please enter your business or company name.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.workEmail.trim() || !emailRegex.test(formData.workEmail.trim())) {
      errs.workEmail = "Please enter a valid work email address.";
    }

    if (!formData.privacyAgreed) {
      errs.privacyAgreed = "You must acknowledge the privacy notice to proceed.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleServiceChange = (id: string) => {
    setFormData((prev) => ({ ...prev, serviceId: id }));
    onServiceSelect(id);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          general: "File size exceeds 10MB limit. Please upload a smaller tender or scope document.",
        }));
        return;
      }
      setFormData((prev) => ({ ...prev, fileName: file.name }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setStatusMessage("");

    const payload = {
      contact_name: formData.fullName.trim(),
      business_name: formData.businessName.trim(),
      email: formData.workEmail.trim(),
      phone: formData.phone.trim() || undefined,
      service_interested: formData.serviceId,
      tender_deadline: formData.tenderDeadline || undefined,
      specific_requirements: [
        formData.fileName ? `[Attached Document: ${formData.fileName}]` : null,
        formData.requirements.trim() || null,
      ]
        .filter(Boolean)
        .join("\n\n"),
    };

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus("success");
        setStatusMessage(
          data.message ||
            "Your enquiry has been received. A senior UK carbon consultant will review your specifications and contact you within one business day."
        );
        // Reset non-essential fields
        setFormData((prev) => ({
          ...prev,
          tenderDeadline: "",
          requirements: "",
          fileName: "",
          privacyAgreed: false,
        }));
      } else {
        setSubmitStatus("error");
        setStatusMessage(
          data.error ||
            "We were unable to submit your enquiry. Please verify your details or contact us directly at info@carbonpinnacle.co.uk."
        );
      }
    } catch {
      setSubmitStatus("error");
      setStatusMessage(
        "A network communication error occurred. Please check your connection or contact our team directly on 020 7123 4567."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedServiceObj = SERVICES.find((s) => s.id === formData.serviceId);

  return (
    <section id="contact" className="py-24 bg-slate-50 border-t border-slate-200 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Context, Reassurance & Process expectations */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-200">
                <span>Direct Consultant Intake</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Request a Tailored Carbon Reporting Quote
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Provide brief details about your company, reporting obligations, and any upcoming tender deadlines. An experienced UK carbon consultant will review your requirements and provide a transparent, fixed-price proposal.
              </p>

              {/* What Happens Next Card */}
              <div className="mt-8 p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  What happens after submitting:
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      1
                    </span>
                    <span>
                      <strong>Consultant Scoping:</strong> A specialist reviews your sector, reporting boundary, and deadline within 24 hours.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      2
                    </span>
                    <span>
                      <strong>Transparent Proposal:</strong> We provide a fixed-price written quotation outlining the exact methodology, data checklist, and guaranteed delivery schedule.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      3
                    </span>
                    <span>
                      <strong>Audit-Ready Execution:</strong> Once approved, we guide data collection and produce your structured, evidence-supported report.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Trust Callout */}
              <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-3">
                <svg className="w-5 h-5 text-emerald-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>
                  <strong>Strict UK Confidentiality:</strong> All tender documents, energy bills, and operational data are handled under strict non-disclosure.
                </span>
              </div>
            </div>

            {/* Direct Line Note */}
            <div className="mt-8 pt-6 border-t border-slate-200 text-xs text-slate-500">
              <p>Prefer to speak immediately with a lead consultant?</p>
              <a
                href="tel:+442071234567"
                className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:text-emerald-800"
              >
                <span>Call +44 (0)20 7123 4567 (Mon–Fri, 9am–5:30pm GMT)</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-lg">
              {submitStatus === "success" ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-3xl font-bold">
                    ✓
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Enquiry Successfully Submitted
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    {statusMessage}
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => setSubmitStatus("idle")}
                      className="px-6 py-2.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      Submit Another Requirement
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Service Selection Indicator */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Service Required *
                    </label>
                    <div className="relative">
                      <select
                        name="serviceId"
                        value={formData.serviceId}
                        onChange={(e) => handleServiceChange(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.number}. {s.title} ({s.badge})
                          </option>
                        ))}
                        <option value="OTHER">08. Other / Bespoke Carbon Advisory</option>
                      </select>
                    </div>

                    {selectedServiceObj && (
                      <div className="mt-2.5 p-3 rounded-lg bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-2.5 text-xs text-emerald-900">
                        <span className="font-bold shrink-0">Selected:</span>
                        <span className="leading-snug">{selectedServiceObj.description}</span>
                      </div>
                    )}
                  </div>

                  {/* Primary Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. Eleanor Vance"
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
                          errors.fullName ? "border-red-500 bg-red-50/30" : "border-slate-200"
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Business / Organisation Name *
                      </label>
                      <input
                        type="text"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleInputChange}
                        placeholder="e.g. Apex Infrastructure Ltd"
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
                          errors.businessName ? "border-red-500 bg-red-50/30" : "border-slate-200"
                        }`}
                      />
                      {errors.businessName && (
                        <p className="mt-1 text-xs text-red-600">{errors.businessName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Work Email Address *
                      </label>
                      <input
                        type="email"
                        name="workEmail"
                        value={formData.workEmail}
                        onChange={handleInputChange}
                        placeholder="e.g. e.vance@apex-infra.co.uk"
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
                          errors.workEmail ? "border-red-500 bg-red-50/30" : "border-slate-200"
                        }`}
                      />
                      {errors.workEmail && (
                        <p className="mt-1 text-xs text-red-600">{errors.workEmail}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Phone Number (optional)
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. 020 7946 0123"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>
                  </div>

                  {/* Tender / Project Deadline */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Project or Tender Submission Deadline (if applicable)
                    </label>
                    <input
                      type="date"
                      name="tenderDeadline"
                      value={formData.tenderDeadline}
                      onChange={handleInputChange}
                      className="w-full sm:w-1/2 px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      Turnaround typically requires 5–10 business days depending on scope and data availability. Express service can be accommodated for critical tenders.
                    </p>
                  </div>

                  {/* Requirements Description */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Description of Requirements
                    </label>
                    <textarea
                      name="requirements"
                      rows={3}
                      value={formData.requirements}
                      onChange={handleInputChange}
                      placeholder="Outline any specific frameworks (e.g. NHS procurement, Crown Commercial Service, SECR financial year-end, Scope 3 supply chain request)..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  {/* Document Attachment */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Relevant Document Attachment (optional)
                    </label>
                    <div className="flex items-center gap-3">
                      <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors">
                        <svg className="w-4 h-4 text-emerald-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.37l-10.94 10.94a1.5 1.5 0 01-2.122-2.122l7.693-7.693" />
                        </svg>
                        <span>Attach Tender Specification / RFP (PDF/DOCX, max 10MB)</span>
                        <input
                          type="file"
                          accept=".pdf,.docx,.doc,.xlsx,.xls,.csv"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                      {formData.fileName && (
                        <span className="text-xs text-emerald-800 font-medium truncate max-w-xs">
                          ✓ {formData.fileName}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Privacy Checkbox */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="privacyAgreed"
                        checked={formData.privacyAgreed}
                        onChange={handleInputChange}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                      />
                      <span className="text-xs text-slate-600 leading-snug">
                        I acknowledge that Carbon Pinnacle Group will process my details to respond to this commercial enquiry in accordance with the{" "}
                        <a href="/privacy" target="_blank" className="text-emerald-700 underline font-medium">
                          Privacy Policy
                        </a>
                        .
                      </span>
                    </label>
                    {errors.privacyAgreed && (
                      <p className="mt-1 text-xs text-red-600">{errors.privacyAgreed}</p>
                    )}
                  </div>

                  {/* Error banner if general or submission failure */}
                  {(errors.general || (submitStatus === "error" && statusMessage)) && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                      {errors.general || statusMessage}
                    </div>
                  )}

                  {/* Submit CTA */}
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-semibold text-base py-4 shadow-md transition-all duration-150"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                          </svg>
                          <span>Submitting Your Requirements...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Enquiry for Tailored Proposal</span>
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                          </svg>
                        </>
                      )}
                    </button>
                    <p className="mt-2 text-center text-[11px] text-slate-500">
                      Fixed upfront consultancy pricing • Direct senior consultant engagement • No SaaS software subscription
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
