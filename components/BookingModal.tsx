"use client";

import { useState, useEffect, type FormEvent } from "react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTopic?: string;
}

// Generate the next 10 UK business days (excluding weekends)
function getNextBusinessDays(count = 8) {
  const days: { dateStr: string; displayDay: string; displayDate: string }[] = [];
  const current = new Date();
  while (days.length < count) {
    current.setDate(current.getDate() + 1);
    const dayOfWeek = current.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const dateStr = current.toISOString().split("T")[0];
      const displayDay = current.toLocaleDateString("en-GB", { weekday: "short" });
      const displayDate = current.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
      days.push({ dateStr, displayDay, displayDate });
    }
  }
  return days;
}

const TIME_SLOTS = [
  "09:30 GMT (Morning)",
  "11:00 GMT (Morning)",
  "14:00 GMT (Afternoon)",
  "15:30 GMT (Afternoon)",
];

export default function BookingModal({
  isOpen,
  onClose,
  defaultTopic = "Carbon Reporting & PPN 006 / SECR Scoping",
}: BookingModalProps) {
  const businessDays = getNextBusinessDays(8);
  const [selectedDate, setSelectedDate] = useState(businessDays[0]?.dateStr || "");
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(defaultTopic);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL;

  // Escape key closes modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!fullName.trim() || !workEmail.trim() || !businessName.trim()) {
      setErrorMessage("Please complete all required fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact_name: fullName.trim(),
          business_name: businessName.trim(),
          email: workEmail.trim(),
          phone: phone.trim() || undefined,
          service_interested: "CONSULTATION_CALL",
          tender_deadline: selectedDate,
          specific_requirements: `[CONSULTATION CALL BOOKING]\nRequested Date: ${selectedDate}\nRequested Time Slot: ${selectedTime}\nTopic: ${topic}`,
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setIsBooked(true);
      } else {
        setErrorMessage(
          result.error || "Unable to confirm booking. Please try again or call our London team directly."
        );
      }
    } catch {
      setErrorMessage("Network error connecting to booking service. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Dialog Container */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-forest-950 via-forest-900 to-slate-900 p-6 sm:p-8 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors text-sm"
            aria-label="Close booking modal"
          >
            ✕
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-2 border border-emerald-500/30">
            <span>Direct Consultant Booking</span>
            <span>•</span>
            <span>30-Minute Scoping Call</span>
          </div>

          <h3 id="booking-modal-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Book a Carbon Consultancy Call
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-lg">
            Discuss your reporting requirements, tender deadlines, and scoping with an experienced UK carbon consultant.
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          {calendlyUrl ? (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Opening direct scheduling calendar:
              </p>
              <iframe
                src={calendlyUrl}
                width="100%"
                height="500"
                className="rounded-xl border border-slate-200"
                title="Calendly Booking Schedule"
              />
            </div>
          ) : isBooked ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-2xl font-bold">
                ✓
              </div>
              <h4 className="text-2xl font-extrabold text-slate-900">
                Consultation Call Requested
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{fullName}</strong>. We have logged your request for{" "}
                <strong>{selectedDate}</strong> during the <strong>{selectedTime}</strong> slot.
              </p>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 max-w-md mx-auto text-left space-y-1.5">
                <p><strong>Organisation:</strong> {businessName}</p>
                <p><strong>Work Email:</strong> {workEmail}</p>
                <p><strong>Topic:</strong> {topic}</p>
                <p><strong>Consultant Confirmation:</strong> A senior consultant will review and send your calendar invitation with video call link shortly.</p>
              </div>
              <div className="pt-4 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm px-8 py-3 transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Step 1: Select Date */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  1. Select Preferred Date (UK Working Days)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {businessDays.map((bDay) => {
                    const isSelected = selectedDate === bDay.dateStr;
                    return (
                      <button
                        key={bDay.dateStr}
                        type="button"
                        onClick={() => setSelectedDate(bDay.dateStr)}
                        className={`p-2.5 rounded-xl border text-center transition-all ${
                          isSelected
                            ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                            : "bg-white hover:bg-slate-50 text-slate-800 border-slate-200"
                        }`}
                      >
                        <p className={`text-[10px] uppercase font-bold ${isSelected ? "text-emerald-100" : "text-slate-500"}`}>
                          {bDay.displayDay}
                        </p>
                        <p className="text-xs font-bold mt-0.5">{bDay.displayDate}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Select Time */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  2. Select Convenient Time Slot
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition-all ${
                          isSelected
                            ? "bg-emerald-50 text-emerald-800 border-emerald-600 ring-1 ring-emerald-600"
                            : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                        }`}
                      >
                        {slot.split(" ")[0]} <span className="text-[10px] text-slate-600 font-normal block">{slot.split(" ")[2]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Contact Details */}
              <div className="pt-2 border-t border-slate-100 space-y-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  3. Your Details
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Business / Company Name *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      required
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="Work Email Address *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number (optional)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Reporting focus / deadline / tender questions"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              {errorMessage && (
                <p className="text-xs text-red-600 font-medium p-2.5 rounded-lg bg-red-50 border border-red-200">
                  {errorMessage}
                </p>
              )}

              {/* Action Buttons */}
              <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
                <span className="text-[11px] text-slate-500">
                  Direct UK consultancy consultation • Confidential
                </span>
                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs font-semibold shadow-sm transition-colors"
                  >
                    {isSubmitting ? "Confirming..." : "Confirm Consultation Call"}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
