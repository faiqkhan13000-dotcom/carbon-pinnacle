"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "What is a PPN 006 Carbon Reduction Plan?",
    answer:
      "Procurement Policy Note 006/21 (PPN 006) requires prospective suppliers bidding on UK central government, NHS, and defence framework contracts with an anticipated value of £5 million or more per annum to publish a compliant Carbon Reduction Plan. The plan must establish a verified emissions baseline across Scope 1, Scope 2, and five specific Scope 3 categories (business travel, employee commuting, upstream transport, downstream transport, and waste generated in operations), state a clear environmental commitment to achieving Net Zero by 2050, and be formally signed off at board level or by an executive director.",
  },
  {
    question: "Does every business need a Carbon Reduction Plan?",
    answer:
      "Not all businesses are legally required to hold a Carbon Reduction Plan. Mandatory PPN 006 compliance applies specifically to commercial organisations bidding for qualifying UK public sector contracts. However, many private commercial clients, tier-1 contractors, and framework operators increasingly require Carbon Reduction Plans as part of their supply-chain pre-qualification questionnaires (PQQs) and ESG procurement scoring. Having an audit-ready plan in place protects commercial competitiveness.",
  },
  {
    question: "Does SECR apply to every UK business?",
    answer:
      "No. Streamlined Energy and Carbon Reporting (SECR) applies specifically to quoted companies, large unquoted UK companies, and large Limited Liability Partnerships (LLPs). An unquoted company or LLP qualifies if it meets at least two of the following Companies Act 2006 thresholds: 250 or more employees, an annual turnover of £36 million or more, or a balance sheet total of £18 million or more. Smaller organisations below these statutory thresholds are exempt from mandatory SECR filing, though many choose voluntary reporting to satisfy client requests.",
  },
  {
    question: "How long does a carbon report take?",
    answer:
      "A typical business carbon footprint or PPN 006 Carbon Reduction Plan is completed within 5 to 10 business days once all required operational activity data is received. For complex multi-site operations or comprehensive Scope 3 value-chain mapping, delivery typically ranges from 10 to 15 business days. Express turnaround can also be arranged for businesses facing urgent tender submission deadlines, dependent on scope and data availability.",
  },
  {
    question: "What information will you need from us?",
    answer:
      "The information required depends on your reporting scope. For Scope 1 and 2, we typically request utility statements (electricity and natural gas meter readings in kWh), company fleet fuel records or business mileage logs, and refrigerant top-up logs. For Scope 3 and PPN 006 requirements, we collect business travel records, employee commuting estimates, freight transport data, and operational waste invoices. We provide a structured intake template to guide your team step-by-step.",
  },
  {
    question: "Can you help with Scope 3 emissions separately?",
    answer:
      "Yes. We deliver standalone Scope 3 emissions assessments for organisations that already calculate Scope 1 and 2 internally or who face specific requests from commercial clients and investors. We evaluate the 15 GHG Protocol Scope 3 categories, determine material relevance, and quantify supply-chain emissions using spend-based, activity-based, or hybrid methodologies with full documentation of data sources and assumptions.",
  },
  {
    question: "Are reports independently verified?",
    answer:
      "We prepare structured, evidence-supported carbon reports designed to facilitate internal review, external audit and independent verification. Independent verification (also known as third-party assurance under standards such as ISO 14064-3) is a separate formal assurance engagement conducted by an external accredited auditing body. While Carbon Pinnacle Group does not act as an independent certification body, our calculation workings, documented assumptions, and DEFRA emission factor trails are compiled specifically to withstand rigorous external audit scrutiny.",
  },
  {
    question: "How much do your services cost?",
    answer:
      "We operate on a clear, fixed-price consultancy model tailored to your organisational scope and data complexity, rather than charging expensive recurring software subscriptions or open-ended hourly fees. Pricing reflects the specific service (such as a single-site PPN 006 plan, annual SECR disclosure filing, or whole-life embodied carbon assessment). We provide a transparent, all-inclusive written proposal within 24 hours of reviewing your requirements.",
  },
  {
    question: "What is the difference between embodied carbon reporting and LCA?",
    answer:
      "Embodied carbon reporting measures the greenhouse gas emissions associated with the materials, manufacturing, transport, construction, maintenance, and end-of-life disposal of physical assets, buildings, and civil infrastructure. It is typically conducted within the built environment using standards such as the RICS Professional Standard and EN 15978. A Life Cycle Assessment (LCA) is a broader, multi-indicator environmental methodology governed by ISO 14040 and ISO 14044 that evaluates the full lifecycle impacts (including carbon, water depletion, acidification, and resource consumption) of specific commercial products, packaging, materials, or manufacturing processes.",
  },
];

export default function HomepageFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {FAQS.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
              isOpen
                ? "bg-white border-emerald-500/50 shadow-md ring-1 ring-emerald-500/20"
                : "bg-white border-slate-200 hover:border-slate-300"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {index + 1}. {faq.question}
              </span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-bold transition-all duration-200 ${
                  isOpen
                    ? "bg-emerald-700 text-white rotate-180"
                    : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
                aria-hidden="true"
              >
                ↓
              </span>
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-slate-100">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
