"use client";

import { useEffect } from "react";
import Link from "next/link";
import type { OutcomeService } from "@/lib/services";

interface ServiceOutcomeModalProps {
  outcome: OutcomeService | null;
  onClose: () => void;
  onRequestQuote: (serviceId: string) => void;
  onBookCall: () => void;
}

export default function ServiceOutcomeModal({
  outcome,
  onClose,
  onRequestQuote,
  onBookCall,
}: ServiceOutcomeModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (outcome) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [outcome, onClose]);

  if (!outcome) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="outcome-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-forest-950 via-forest-900 to-slate-900 p-6 sm:p-8 text-white relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors text-sm"
            aria-label="Close service details"
          >
            ✕
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-3 border border-emerald-500/30">
            <span>Service {outcome.number}</span>
            <span>•</span>
            <span>Turnaround: {outcome.turnaround}</span>
          </div>

          <h3 id="outcome-modal-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight pr-8">
            {outcome.serviceName}
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
            {outcome.overview}
          </p>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2.5">
              What&apos;s Included
            </h4>
            <ul className="space-y-2.5">
              {outcome.whatsIncluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <span className="mt-1 w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold shrink-0">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-[#f4f8f5] border border-slate-200/80">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              Standards &amp; Requirements Covered
            </h4>
            <div className="flex flex-wrap gap-2">
              {outcome.frameworks.map((fw, idx) => (
                <span
                  key={idx}
                  className="text-xs font-medium px-2.5 py-1 rounded-full bg-white text-slate-700 border border-slate-200"
                >
                  {fw}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote(outcome.serviceId);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm px-6 py-3 shadow-sm transition-colors"
              >
                <span>Get a Tailored Quote</span>
                <span>&rarr;</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookCall();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm px-5 py-3 border border-slate-200 transition-colors"
              >
                <span>Book a Call</span>
              </button>
            </div>

            <Link
              href={outcome.href}
              onClick={onClose}
              className="text-center text-xs font-bold text-emerald-800 hover:text-emerald-900 hover:underline py-2"
            >
              View full service page &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
