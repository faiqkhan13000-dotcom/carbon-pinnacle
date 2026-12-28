"use client";

import { useState } from "react";
import BookingModal from "./BookingModal";

interface SECRHeroActionsProps {
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  align?: "left" | "center";
}

export default function SECRHeroActions({
  primaryLabel = "Book Your Free Consultation",
  secondaryLabel = "Check If You Need to Report",
  secondaryHref = "#eligibility-checker",
  align = "left",
}: SECRHeroActionsProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
      <div
        className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        <button
          type="button"
          onClick={() => setIsBookingOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm sm:text-base px-7 py-3.5 shadow-lg shadow-emerald-900/15 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
        >
          <span>{primaryLabel}</span>
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </button>

        <a
          href={secondaryHref}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm sm:text-base px-7 py-3.5 border border-slate-200 shadow-xs transition-colors"
        >
          <span>{secondaryLabel}</span>
          <svg
            className="w-4 h-4 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"
            />
          </svg>
        </a>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultTopic="SECR Reporting & Carbon/Energy Compliance"
      />
    </>
  );
}
