import type { Metadata } from "next";
import Link from "next/link";
import SECRReportChart from "@/components/SECRReportChart";
import SECRHeroActions from "@/components/SECRHeroActions";
import SECRDeliverables from "@/components/SECRDeliverables";
import SECRProcess from "@/components/SECRProcess";
import SECRFAQ from "@/components/SECRFAQ";

export const metadata: Metadata = {
  title: "Carbon & Energy Reporting (SECR) | Carbon Pinnacle Group",
  description:
    "Expert Streamlined Energy and Carbon Reporting (SECR) support for large UK businesses. We handle your annual Directors' report submission — fully compliant, accurately calculated, on time.",
};

const inclusions = [
  {
    title: "Energy Consumption Data",
    description:
      "Collection and verification of all energy data across gas, electricity, and transport fuel — covering UK and global operations as required.",
  },
  {
    title: "tCO₂e Calculations",
    description:
      "Precise greenhouse gas calculations in tonnes of CO₂ equivalent using current DEFRA/DESNZ conversion factors and the GHG Protocol methodology.",
  },
  {
    title: "Mandatory Intensity Ratio",
    description:
      "We calculate and disclose your energy intensity ratio (e.g., kWh per £ revenue or per employee) as required under SECR regulations.",
  },
  {
    title: "Directors' Report Inclusion",
    description:
      "Properly formatted SECR disclosures ready for inclusion in your annual Directors' report, in line with the Companies Act 2006 requirements.",
  },
  {
    title: "Year-on-Year Comparison",
    description:
      "We present your emissions alongside prior-year data and document any significant changes — a SECR requirement for all reporting periods after year one.",
  },
];

const benefits = [
  {
    title: "Reduce Regulatory Risk",
    description:
      "SECR errors in statutory filings can attract scrutiny from Companies House and reputational risk. Our expert review eliminates common compliance gaps.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
        />
      </svg>
    ),
  },
  {
    title: "Save Internal Resource",
    description:
      "Carbon reporting is time-intensive. Outsourcing to Carbon Pinnacle Group frees your finance and operations teams to focus on core business activities.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: "Build Investor Confidence",
    description:
      "Accurate, well-presented carbon disclosures strengthen ESG narratives for investors, lenders, and insurers who increasingly scrutinise climate data.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941"
        />
      </svg>
    ),
  },
  {
    title: "Platform for Reduction",
    description:
      "SECR data forms the foundation of any meaningful carbon reduction strategy. We help you use your baseline to set credible targets and track progress.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5m.75-9 3-3 2.148 2.148A12.061 12.061 0 0 1 16.5 7.605"
        />
      </svg>
    ),
  },
];

export default function SECRPage() {
  return (
    <div className="flex flex-col bg-white text-slate-900">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f4f8f5] via-emerald-50/20 to-white border-b border-slate-100 pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-full max-w-7xl bg-gradient-to-tr from-emerald-100/40 via-teal-50/20 to-transparent blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
            {/* Left Content Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-emerald-200/90 shadow-sm text-xs font-semibold text-emerald-900 mb-6">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                <span>For large UK companies and LLPs</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                SECR Reporting{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-emerald-800 to-forest-900">
                  Service
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg font-semibold text-slate-800 leading-relaxed max-w-xl">
                Need to prepare your SECR report? We&apos;ll handle the calculations and paperwork, making the process straightforward.
              </p>

              <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-xl">
                Share your energy bills, fuel usage and mileage records. We&apos;ll work out your energy consumption and carbon emissions, prepare your SECR report and provide a workbook detailing the calculations behind each figure.
              </p>

              {/* Inline Highlights */}
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-medium text-slate-700">
                {[
                  "Upfront fixed pricing",
                  "Completed in around 2–4 weeks",
                  "Detailed workbook with supporting calculations",
                ].map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <svg
                        className="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <SECRHeroActions primaryLabel="Book a Free Consultation" />
              </div>
            </div>

            {/* Right Visual Chart Column */}
            <div className="lg:col-span-6">
              <SECRReportChart />
            </div>
          </div>
        </div>
      </section>

      {/* ── Who Needs SECR ── */}
      <section
        id="eligibility-checker"
        className="py-20 lg:py-24 bg-white border-b border-slate-200 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
                SECR Eligibility
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-4 mb-5">
                Who Needs to Report Under SECR?
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-4">
                SECR (Streamlined Energy and Carbon Reporting) has applied since April 2019 and affects a wide range of UK organisations. If your business meets any of the thresholds below, you have a legal obligation to report.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Failure to comply can result in Companies House filings being rejected and reputational consequences. Carbon Pinnacle Group ensures your disclosures are accurate, complete, and submitted on time every year.
              </p>
            </div>

            <div className="rounded-3xl bg-[#f4f8f5] border border-slate-200/90 p-7 sm:p-9 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">SECR Applies To</h3>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-emerald-700 flex items-center justify-center">
                    <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                  </span>
                  <span className="text-slate-700">
                    <strong className="text-slate-900">Quoted companies</strong> (all UK-incorporated, listed on a recognised investment exchange)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-emerald-700 flex items-center justify-center">
                    <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                  </span>
                  <span className="text-slate-700">
                    <strong className="text-slate-900">Large unquoted companies &amp; LLPs</strong> meeting at least two of the following thresholds:
                  </span>
                </li>
              </ul>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: "Employees", value: "250+" },
                  { label: "Annual Turnover", value: "£36m+" },
                  { label: "Balance Sheet", value: "£18m+" },
                ].map((t) => (
                  <div
                    key={t.label}
                    className="rounded-2xl bg-white p-4 text-center border border-slate-200/90 shadow-xs"
                  >
                    <div className="text-xl font-extrabold text-emerald-700">{t.value}</div>
                    <div className="text-xs font-medium text-slate-500 mt-1">{t.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What You Get for One Fixed Fee ── */}
      <SECRDeliverables />

      {/* ── What Your SECR Report Includes ── */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
              Deliverables
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-4 mb-4">
              What Your SECR Report Includes
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We prepare every element required under the Companies (Directors&apos; Report) and Limited Liability Partnerships (Energy and Carbon Report) Regulations 2018.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {inclusions.map((item, i) => (
              <div
                key={i}
                className="rounded-2xl bg-[#f4f8f5] p-7 border border-slate-200/90 shadow-xs card-hover"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-emerald-200/80 mb-5">
                  <span className="text-sm font-extrabold text-emerald-800">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section className="py-20 lg:py-24 bg-[#f4f8f5] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100/70 px-3.5 py-1 rounded-full border border-emerald-200">
              Why Work With Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-4 mb-4">
              Benefits of Expert SECR Support
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Working with Carbon Pinnacle Group goes beyond compliance — it builds the carbon intelligence your business needs to thrive.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="flex gap-5 rounded-2xl p-7 border border-slate-200/90 bg-white shadow-xs card-hover"
              >
                <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 shadow-xs">
                  {b.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{b.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── From First Call to Directors' Report ── */}
      <SECRProcess />

      {/* ── SECR Reporting FAQs ── */}
      <SECRFAQ />

      {/* ── Final CTA ── */}
      <section className="py-20 bg-gradient-to-br from-forest-950 via-slate-900 to-forest-950 text-white border-b border-slate-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-6 border border-emerald-500/30">
            <span>UK Carbon Consultancy</span>
            <span>•</span>
            <span>Fixed-Price Proposals</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Ready to simplify your SECR reporting?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 mb-9 max-w-2xl mx-auto leading-relaxed">
            Contact Carbon Pinnacle Group today to discuss your SECR requirements. We&apos;ll scope your project and provide a fixed-fee proposal within 48 hours.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-emerald-950 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Start Your SECR Report</span>
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="/#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-600 hover:border-slate-400 hover:bg-white/10 px-8 py-4 text-base font-semibold text-white transition-colors"
            >
              <span>Back to Services</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
