"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import BookingModal from "./BookingModal";

interface SECRFAQItem {
  id: string;
  question: string;
  renderAnswer: (openBooking: () => void) => ReactNode;
}

const LEFT_FAQS: SECRFAQItem[] = [
  {
    id: "faq-what-secr-reporting",
    question: "What is SECR reporting?",
    renderAnswer: () => (
      <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        <p>
          <strong className="text-slate-900">
            SECR (Streamlined Energy and Carbon Reporting) is the UK rule that makes quoted and large companies report their energy use and carbon emissions
          </strong>{" "}
          in their annual report. It has applied since April 2019, under regulations made in 2018.
        </p>
        <p>
          Companies put the figures in their Directors&apos; Report, and LLPs in an Energy and Carbon Report. The disclosure covers energy use in kWh, the emissions from it, an intensity ratio, last year&apos;s figures and the steps taken to use energy more efficiently. The government sets out the rules in its{" "}
          <a
            href="https://www.gov.uk/government/publications/environmental-reporting-guidelines-including-mandatory-greenhouse-gas-emissions-reporting-guidance"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
          >
            environmental reporting guidelines
          </a>
          .
        </p>
      </div>
    ),
  },
  {
    id: "faq-who-has-report-under-secr-uk",
    question: "Who has to report under SECR in the UK?",
    renderAnswer: () => (
      <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        <p>
          <strong className="text-slate-900">
            All UK quoted companies, plus large unquoted companies and large LLPs.
          </strong>{" "}
          You count as large if you meet at least two of three tests: turnover over £36 million, a balance sheet over £18 million, or more than 250 employees.
        </p>
        <p>
          If you used <strong className="text-slate-900">40,000 kWh of UK energy or less</strong> in the year, you are exempt from the detailed figures, but you must still say so in your Directors&apos; Report. Group and subsidiary rules can change who reports, so confirm your position with your auditor. Check the thresholds in our{" "}
          <a
            href="#eligibility-checker"
            className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
          >
            SECR eligibility section
          </a>
          .
        </p>
      </div>
    ),
  },
  {
    id: "faq-did-april-2025-threshold-changes-raise-secr",
    question: "Did the April 2025 threshold changes raise the SECR thresholds?",
    renderAnswer: () => (
      <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        <p>
          <strong className="text-slate-900">No.</strong> For financial years starting on or after 6 April 2025, the general Companies Act thresholds rose to £54 million turnover and a £27 million balance sheet, but{" "}
          <strong className="text-slate-900">the SECR thresholds did not change</strong>. They are still £36 million, £18 million and 250 employees.
        </p>
        <p>
          That opens a gap that did not exist before. A company with turnover between £36 million and £54 million can now file medium-sized accounts and still have to make SECR disclosures, so run the SECR test separately from your accounts test each year.
        </p>
      </div>
    ),
  },
  {
    id: "faq-what-must-secr-disclosure-include",
    question: "What must an SECR disclosure include?",
    renderAnswer: () => (
      <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        <p>For large unquoted companies and LLPs, the Directors&apos; Report must show:</p>
        <ul className="space-y-1.5 pl-1">
          {[
            "UK energy use in kWh, covering electricity, gas and transport fuel at a minimum",
            "the Scope 1 and 2 emissions from that energy, in tCO₂e",
            "business travel in employees' own vehicles (grey fleet)",
            "at least one intensity ratio, such as tCO₂e per £m turnover",
            "last year's figures, from your second year of reporting",
            "the steps you took to use energy more efficiently, and your method",
          ].map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <p>
          Quoted companies report global Scope 1 and 2 emissions and energy use.{" "}
          <Link
            href="/#contact"
            className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
          >
            Request our SECR template
          </Link>{" "}
          to see a field for each requirement.
        </p>
      </div>
    ),
  },
  {
    id: "faq-secr-include-scope-3-emissions",
    question: "Does SECR include Scope 3 emissions?",
    renderAnswer: () => (
      <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        <p>
          <strong className="text-slate-900">Only a small part.</strong> For large unquoted companies and LLPs, the one Scope 3 item SECR requires is business travel in employees&apos; own vehicles, known as grey fleet. The rest of your value chain, such as purchased goods, freight, commuting and waste, is optional.
        </p>
        <p>
          So an SECR report is{" "}
          <strong className="text-slate-900">not enough for a PPN 006 Carbon Reduction Plan</strong>, which needs five Scope 3 categories, or for customers who ask for figures to report their own Scope 3. A{" "}
          <Link
            href="/carbon-footprint"
            className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
          >
            carbon footprint assessment
          </Link>{" "}
          covers the rest, built on the same energy and travel data.
        </p>
      </div>
    ),
  },
  {
    id: "faq-secr-reporting-need-verified-or-certified",
    question: "Does SECR reporting need to be verified or certified?",
    renderAnswer: () => (
      <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        <p>
          <strong className="text-slate-900">
            No. SECR does not legally require third-party verification or assurance.
          </strong>{" "}
          Your board approves the disclosure and a director signs it, as part of the Directors&apos; Report.
        </p>
        <p>
          Some companies choose independent verification to a standard such as ISO 14064-3 because a lender or investor asks for it. An accredited body provides that, and our work is not that kind of verification. If you need it, we will tell you on the first call.
        </p>
      </div>
    ),
  },
];

const RIGHT_FAQS: SECRFAQItem[] = [
  {
    id: "faq-will-auditors-able-check-secr-figures",
    question: "Will our auditors be able to check your SECR figures?",
    renderAnswer: () => (
      <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        <p>
          <strong className="text-slate-900">Yes, they are built to be checked.</strong> Alongside the Directors&apos; Report wording you get a calculation workbook that traces every figure to its invoice or mileage record, the unit conversion and the UK Government conversion factor used, with each assumption and estimate written down.
        </p>
        <p>
          We also answer your external auditor&apos;s questions during year-end review, with{" "}
          <strong className="text-slate-900">12 months of support</strong> through audit and Companies House filing. Our{" "}
          <Link
            href="/#methodology"
            className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
          >
            methodology section
          </Link>{" "}
          shows how we calculate.
        </p>
      </div>
    ),
  },
  {
    id: "faq-need-secr-software-or-consultant",
    question: "Do we need SECR software or a consultant?",
    renderAnswer: () => (
      <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        <p>
          <strong className="text-slate-900">
            Most companies only need SECR figures once a year, so a consultant is usually simpler.
          </strong>{" "}
          We gather and check the data, write the Directors&apos; Report wording and answer your auditor&apos;s questions, with no software to learn and no subscription to keep.
        </p>
        <p>
          Software suits businesses that already employ a sustainability or ESG manager, or want monthly figures fed from their accounts system.
        </p>
      </div>
    ),
  },
  {
    id: "faq-produce-carbon-reduction-plan-from-secr-data",
    question: "Can you produce a Carbon Reduction Plan from our SECR data?",
    renderAnswer: () => (
      <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        <p>
          <strong className="text-slate-900">
            Yes, and you don&apos;t pay twice for the data work.
          </strong>{" "}
          We reuse the same footprint and add what a PPN 006 plan needs on top: five Scope 3 categories (transport and distribution in both directions, waste, business travel and employee commuting), reduction targets and a net zero commitment.
        </p>
        <p>
          Large companies bidding for central government contracts worth more than £5 million a year need a plan, and so do many NHS suppliers. See how our{" "}
          <Link
            href="/ppn-006"
            className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
          >
            Carbon Reduction Plans
          </Link>{" "}
          work.
        </p>
      </div>
    ),
  },
  {
    id: "faq-how-long-secr-reporting-take",
    question: "How long does SECR reporting take?",
    renderAnswer: (openBooking) => (
      <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        <p>
          <strong className="text-slate-900">Usually 2 to 4 weeks from your first call</strong>, or{" "}
          <strong className="text-slate-900">within 5 working days of receiving your data</strong>{" "}
          with our fast-track option when an audit deadline is close.
        </p>
        <p>
          Collecting your data takes 1 to 4 weeks, depending on your records: utility bills, fuel records and business mileage for the financial year. Once it is with us, we calculate and deliver in 1 to 2 weeks. Most finance teams start shortly after year-end, so the disclosure is ready well before the accounts are filed.{" "}
          <button
            type="button"
            onClick={openBooking}
            className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
          >
            Book a free call
          </button>{" "}
          to plan around your year-end.
        </p>
      </div>
    ),
  },
  {
    id: "faq-how-much-secr-reporting-cost",
    question: "How much does SECR reporting cost?",
    renderAnswer: () => (
      <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        <p>
          With us it is a{" "}
          <strong className="text-slate-900">fixed project fee, agreed before we start</strong>,
          never day rates or hourly billing. Companies in SECR scope vary widely, so we set the fee on a free 30-minute scoping call.
        </p>
        <p>
          It depends on the number of UK sites, how complex your fleet and grey fleet are, and your group structure, and on whether you also want wider Scope 3 or a Carbon Reduction Plan from the same data. Every engagement includes the workbook, the Directors&apos; Report wording, a shareable dashboard and 12 months of support.{" "}
          <Link
            href="/#contact"
            className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
          >
            Request a written scope
          </Link>
          .
        </p>
      </div>
    ),
  },
];

function FAQAccordionColumn({
  items,
  openId,
  onToggle,
  onOpenBooking,
}: {
  items: SECRFAQItem[];
  openId: string | null;
  onToggle: (id: string) => void;
  onOpenBooking: () => void;
}) {
  return (
    <div className="space-y-4">
      {items.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            id={faq.id}
            className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
              isOpen
                ? "bg-white border-emerald-500/50 shadow-md ring-1 ring-emerald-500/20"
                : "bg-white border-slate-200 hover:border-slate-300"
            }`}
          >
            <h3>
              <button
                type="button"
                onClick={() => onToggle(faq.id)}
                className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                aria-expanded={isOpen}
                aria-controls={`${faq.id}-body`}
              >
                <span className="text-base font-bold text-slate-900 leading-snug">
                  {faq.question}
                </span>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-bold transition-all duration-200 ${
                    isOpen
                      ? "bg-emerald-700 text-white rotate-180"
                      : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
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
                id={`${faq.id}-body`}
                role="region"
                aria-label={faq.question}
                className="px-5 sm:px-6 pb-6 pt-3 border-t border-slate-100"
              >
                {faq.renderAnswer(onOpenBooking)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function SECRFAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-what-secr-reporting");
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 lg:py-24 bg-[#f4f8f5] border-b border-slate-200 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100/70 px-3.5 py-1 rounded-full border border-emerald-200">
              Clear Answers
            </span>
            <h2
              id="faq-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-4 mb-3"
            >
              SECR Reporting{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-emerald-800 to-forest-900">
                FAQs
              </span>
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Straight answers to the threshold, audit and filing questions finance teams ask us.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsBookingOpen(true)}
            className="group w-full lg:w-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-300 p-5 shadow-xs hover:shadow-md transition-all text-left"
          >
            <div>
              <p className="text-sm font-bold text-slate-900">Still have a question?</p>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                A free 30-minute call is the quickest way to an answer.
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-700 group-hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 transition-colors">
              <span>Book a free call</span>
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </button>
        </div>

        {/* Two-Column FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start">
          <FAQAccordionColumn
            items={LEFT_FAQS}
            openId={openId}
            onToggle={handleToggle}
            onOpenBooking={() => setIsBookingOpen(true)}
          />
          <FAQAccordionColumn
            items={RIGHT_FAQS}
            openId={openId}
            onToggle={handleToggle}
            onOpenBooking={() => setIsBookingOpen(true)}
          />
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
