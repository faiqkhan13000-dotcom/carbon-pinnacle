"use client";

import { useState } from "react";
import Link from "next/link";
import BookingModal from "./BookingModal";

interface ProcessStep {
  number: string;
  title: string;
  meta: string;
  duration: string;
  description: string;
  linkLabel?: string;
  linkHref?: string;
}

const STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Identify",
    meta: "60-minute call · Together",
    duration: "60-min call",
    description:
      "An onboarding call with your lead consultant. We confirm you are in scope, agree the financial year and the sites, fleet and companies to include, and send you a checklist of the data we need.",
    linkLabel: "Phase 1 in our methodology",
    linkHref: "/#methodology",
  },
  {
    number: "02",
    title: "Collect",
    meta: "1 to 4 weeks · You, with our help",
    duration: "1 to 4 weeks",
    description:
      "You add your energy bills, fuel records and business mileage for the year to your portal. We chase anything missing and check in every week to keep things moving.",
    linkLabel: "Phase 2 in our methodology",
    linkHref: "/#methodology",
  },
  {
    number: "03",
    title: "Calculate & write",
    meta: "1 to 2 weeks · Us",
    duration: "1 to 2 weeks",
    description:
      "We work out your energy use in kWh and your emissions with the latest UK Government conversion factors, check every input, then write your directors' report section and the workbook behind it.",
    linkLabel: "Phase 3 in our methodology",
    linkHref: "/#methodology",
  },
  {
    number: "04",
    title: "Audit & filing",
    meta: "Year-end review · Us, with your auditor",
    duration: "12 months",
    description:
      "Your board approves the disclosure and a director signs it. We answer your auditor's questions for 12 months, through audit and Companies House filing.",
  },
];

export default function SECRProcess() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-20 lg:py-24 bg-gradient-to-br from-emerald-800 via-emerald-900 to-forest-950 border-b border-emerald-950/40 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-200 bg-emerald-500/20 px-3.5 py-1 rounded-full border border-emerald-400/30">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" aria-hidden="true" />
            <span>How it works</span>
          </span>
          <h2
            id="process-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-4 mb-4"
          >
            From first call to{" "}
            <span className="text-emerald-300">directors&apos; report</span>
          </h2>
          <p className="text-base text-emerald-100/90 leading-relaxed">
            Usually 2 to 4 weeks. You send us your energy and mileage records, we do the work, and your board approves the disclosure.
          </p>
        </div>

        {/* Interactive Timeline Rail */}
        <div className="hidden lg:grid grid-cols-4 gap-4 mb-6">
          {STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 rounded-xl p-2 -m-2 transition-colors"
                aria-label={`View step ${step.number}: ${step.title}`}
              >
                <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden mb-2.5">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-full bg-emerald-300"
                        : isCompleted
                        ? "w-full bg-emerald-500/80"
                        : "w-0 bg-emerald-300"
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`font-bold transition-colors ${
                      isActive ? "text-white" : "text-emerald-100/70 group-hover:text-white"
                    }`}
                  >
                    {step.number}. {step.title}
                  </span>
                  <span className="text-emerald-200/80 font-medium">{step.duration}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Steps Accordion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: Step List */}
          <ol className="lg:col-span-7 space-y-3">
            {STEPS.map((step, idx) => {
              const isOpen = idx === activeIndex;
              return (
                <li
                  key={step.number}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? "bg-white border-emerald-200 shadow-xl"
                      : "bg-white/95 border-emerald-200/20 hover:bg-white shadow-md"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`secr-step-${idx}`}
                      aria-expanded={isOpen}
                      aria-controls={`secr-step-body-${idx}`}
                      onClick={() => setActiveIndex(idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                    >
                      <span className="flex items-center gap-4 min-w-0">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition-colors ${
                            isOpen
                              ? "bg-emerald-700 text-white"
                              : "bg-emerald-50 text-emerald-800 border border-emerald-100"
                          }`}
                        >
                          {step.number}
                        </span>
                        <span className="flex flex-col min-w-0">
                          <span className="text-base sm:text-lg font-bold text-slate-900">
                            {step.title}
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
                            {step.meta}
                          </span>
                        </span>
                      </span>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all duration-200 ${
                          isOpen
                            ? "bg-emerald-700 text-white rotate-180"
                            : "bg-slate-100 text-slate-600"
                        }`}
                        aria-hidden="true"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.5}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`secr-step-body-${idx}`}
                      role="region"
                      aria-labelledby={`secr-step-${idx}`}
                      className="px-5 sm:px-6 pb-6 pt-1 border-t border-slate-100"
                    >
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                      {step.linkLabel && step.linkHref && (
                        <Link
                          href={step.linkHref}
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:text-emerald-800 transition-colors group"
                        >
                          <span>{step.linkLabel}</span>
                          <svg
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                          </svg>
                        </Link>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          {/* Right: Active Step Summary Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl bg-forest-950/60 border border-emerald-400/25 p-7 sm:p-8 flex flex-col justify-between text-white shadow-xl backdrop-blur-xs">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-200">
                    <span>Step {STEPS[activeIndex].number} of 04</span>
                  </span>
                  <span className="text-xs font-bold text-emerald-300">
                    {STEPS[activeIndex].duration}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {STEPS[activeIndex].title}
                </h3>
                <p className="text-sm font-medium text-emerald-200/90 mt-1">
                  {STEPS[activeIndex].meta}
                </p>

                <p className="mt-5 text-sm sm:text-base text-emerald-50/90 leading-relaxed">
                  {STEPS[activeIndex].description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 mb-3">
                  Typical timeline
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {STEPS.map((step, idx) => (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`rounded-xl px-2.5 py-2 text-center border text-[11px] font-semibold transition-all ${
                        idx === activeIndex
                          ? "bg-emerald-600 border-emerald-400 text-white"
                          : "bg-white/5 border-white/10 text-emerald-100/80 hover:bg-white/10"
                      }`}
                    >
                      <span className="block font-extrabold">{step.number}</span>
                      <span className="block mt-0.5 truncate">{step.duration}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fast-Track Banner */}
        <div className="mt-8 rounded-2xl bg-white border border-emerald-200/40 p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex h-20 w-24 shrink-0 flex-col items-center justify-center rounded-2xl bg-[#f4f8f5] border border-emerald-200/90">
              <span className="text-3xl font-extrabold leading-none text-emerald-700">5</span>
              <span className="text-[11px] font-bold text-slate-600 mt-1">working days</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Working to a deadline? Use fast-track.
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                With fast-track, your disclosure is ready within 5 working days of us receiving your data. Tell us your deadline on the first call.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsBookingOpen(true)}
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm sm:text-base px-7 py-3.5 shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            <span>Book a call</span>
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultTopic="SECR Reporting & Carbon/Energy Compliance"
      />
    </section>
  );
}
