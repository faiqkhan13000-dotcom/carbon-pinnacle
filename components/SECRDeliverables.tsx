import Link from "next/link";

const directorsReportHighlights = [
  "UK energy use in kWh: electricity, gas and transport fuel",
  "Scope 1 and 2 emissions, plus business travel in employees' own cars",
  "An intensity ratio, with last year's figures beside this year's",
  "The steps you took to save energy, and your method",
];

const secrChecklistRows = [
  { label: "UK energy use", tag: "kWh" },
  { label: "Scope 1 and 2 emissions", tag: "tCO₂e" },
  { label: "Travel in own cars", tag: "tCO₂e" },
  { label: "Intensity ratio", tag: "per £m" },
  { label: "Last year's figures", tag: "comparison" },
  { label: "Energy saving and method", tag: "statement" },
];

const workbookRows = [
  { source: "Electricity, April", kwhWidth: "72%", factorWidth: "56%", tco2Width: "64%" },
  { source: "Gas, April", kwhWidth: "58%", factorWidth: "48%", tco2Width: "52%" },
  { source: "Fleet fuel cards", kwhWidth: "66%", factorWidth: "62%", tco2Width: "58%" },
  { source: "Mileage claims", kwhWidth: "42%", factorWidth: "50%", tco2Width: "36%" },
];

const supportMilestones = [
  {
    step: "01",
    title: "Kickoff & scoping call",
    desc: "Agree your reporting boundary, entities and data checklist up front.",
  },
  {
    step: "02",
    title: "Draft review call",
    desc: "Walk through every table, assumption and narrative before director sign-off.",
  },
  {
    step: "03",
    title: "Auditor Q&A support",
    desc: "Direct email help answering factor, methodology and evidence questions.",
  },
  {
    step: "04",
    title: "Companies House filing",
    desc: "On-hand support for 12 months through audit and final filing.",
  },
];

function CheckIcon() {
  return (
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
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
  );
}

export default function SECRDeliverables() {
  return (
    <section
      id="deliverables"
      aria-labelledby="deliverables-heading"
      className="py-20 lg:py-24 bg-[#f4f8f5] border-b border-slate-200 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100/70 px-3.5 py-1 rounded-full border border-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
            <span>What you get</span>
          </span>
          <h2
            id="deliverables-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-4 mb-4"
          >
            What you get for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-emerald-800 to-forest-900">
              one fixed fee
            </span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            The SECR section of your directors&apos; report, the workbook behind every figure, a live dashboard and 12 months of help through audit and filing.
          </p>
        </div>

        <div className="space-y-6">
          {/* ── 1. Featured Card: Directors' Report ── */}
          <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xs overflow-hidden card-hover">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-7 sm:p-10 items-center">
              {/* Left copy */}
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                  <span>Directors&apos; report</span>
                </span>
                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                  Your SECR disclosure, written for you
                </h3>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  The tables and wording for the energy and carbon section of your directors&apos; report, ready to go into your accounts. Your board approves it and a director signs it.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  {directorsReportHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 transition-colors group"
                  >
                    <span>Free SECR guide and template</span>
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
                </div>
              </div>

              {/* Right visual checklist */}
              <div className="lg:col-span-6" aria-hidden="true">
                <div className="rounded-2xl bg-[#f4f8f5] border border-slate-200/90 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div>
                      <p className="text-sm font-bold text-slate-900">Directors&apos; report</p>
                      <p className="text-xs text-slate-500 mt-0.5">What SECR asks for</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-100 border border-emerald-200 px-3 py-1 text-[11px] font-semibold text-emerald-800">
                      All covered
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {secrChecklistRows.map((row) => (
                      <li
                        key={row.label}
                        className="flex items-center justify-between gap-3 rounded-xl bg-white border border-slate-200/80 px-4 py-3 shadow-xs"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white">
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
                          <span className="text-sm font-semibold text-slate-800 truncate">
                            {row.label}
                          </span>
                        </div>
                        <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {row.tag}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* ── 2 & 3. Two-Column Grid: The Workbook & The Dashboard ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* The workbook */}
            <div className="flex flex-col justify-between rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-8 shadow-xs card-hover">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                  <span>The workbook</span>
                </span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">
                  Every figure traced
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  A calculation workbook that links each figure to its bill or mileage record, the conversion and the UK Government factor used, so your auditor can check it.
                </p>

                <div className="mt-5">
                  <Link
                    href="/#methodology"
                    className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 transition-colors group"
                  >
                    <span>How we calculate</span>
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
                </div>
              </div>

              {/* Workbook mockup */}
              <div className="mt-7" aria-hidden="true">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                  <div className="flex items-center gap-2 bg-gradient-to-r from-emerald-800 via-emerald-900 to-forest-950 px-4 py-2.5 text-xs font-semibold text-white">
                    <svg
                      className="h-3.5 w-3.5 text-emerald-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5M9 3.75v16.5"
                      />
                    </svg>
                    <span>Calculation workbook</span>
                  </div>

                  <div className="grid grid-cols-[1.5fr_0.8fr_0.8fr_0.8fr] border-b border-slate-200 bg-[#f4f8f5] px-4 py-2 text-[11px] font-bold text-slate-600">
                    <span>Source</span>
                    <span>kWh</span>
                    <span>Factor</span>
                    <span>tCO₂e</span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {workbookRows.map((row) => (
                      <div
                        key={row.source}
                        className="grid grid-cols-[1.5fr_0.8fr_0.8fr_0.8fr] items-center gap-2 px-4 py-3"
                      >
                        <span className="text-xs font-medium text-slate-800 truncate">
                          {row.source}
                        </span>
                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-slate-300"
                            style={{ width: row.kwhWidth }}
                          />
                        </div>
                        <div className="h-2 rounded-full bg-emerald-50 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-emerald-300"
                            style={{ width: row.factorWidth }}
                          />
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-emerald-700"
                            style={{ width: row.tco2Width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-semibold text-emerald-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  <span>UK Government factor, with its source</span>
                </div>
              </div>
            </div>

            {/* The dashboard */}
            <div className="flex flex-col justify-between rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-8 shadow-xs card-hover">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                  <span>The dashboard</span>
                </span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">
                  Your results, live online
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  A live dashboard of your energy use and emissions to share with your board, customers and tenders. Next year&apos;s figures are added when you report again.
                </p>

                <div className="mt-5">
                  <Link
                    href="/carbon-footprint"
                    className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 transition-colors group"
                  >
                    <span>About the carbon dashboard</span>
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
                </div>
              </div>

              {/* Branded browser dashboard preview */}
              <div className="mt-7" aria-hidden="true">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                  <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="flex flex-1 items-center gap-1.5 rounded-md bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-500 truncate">
                      <svg
                        className="h-3 w-3 shrink-0 text-emerald-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
                        />
                      </svg>
                      <span className="truncate">dashboard.carbonpinnacle.co.uk</span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 bg-[#f4f8f5]">
                    <div className="grid grid-cols-3 gap-2.5 mb-3.5">
                      {[
                        { label: "Energy (kWh)", width: "74%" },
                        { label: "Scope 1 & 2", width: "58%" },
                        { label: "Intensity ratio", width: "64%" },
                      ].map((kpi) => (
                        <div
                          key={kpi.label}
                          className="rounded-xl bg-white border border-slate-200/80 p-3"
                        >
                          <p className="text-[10px] font-semibold text-slate-500 truncate">
                            {kpi.label}
                          </p>
                          <div className="mt-2 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-700"
                              style={{ width: kpi.width }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl bg-white border border-slate-200/80 p-3.5">
                      <div className="flex items-center justify-between text-[10px] font-bold mb-2.5">
                        <span className="text-slate-700">Annual emissions comparison</span>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1 text-emerald-800">
                            <span className="h-2 w-2 rounded-full bg-emerald-700" />
                            This year
                          </span>
                          <span className="inline-flex items-center gap-1 text-slate-500">
                            <span className="h-2 w-2 rounded-full bg-slate-300" />
                            Last year
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-5 items-end gap-2 h-14">
                        {[
                          { prev: "85%", curr: "68%" },
                          { prev: "72%", curr: "56%" },
                          { prev: "64%", curr: "48%" },
                          { prev: "52%", curr: "36%" },
                          { prev: "60%", curr: "44%" },
                        ].map((bar, idx) => (
                          <div key={idx} className="flex items-end justify-center gap-1 h-full">
                            <div
                              className="w-2.5 rounded-t bg-slate-300"
                              style={{ height: bar.prev }}
                            />
                            <div
                              className="w-2.5 rounded-t bg-gradient-to-t from-emerald-700 to-emerald-500"
                              style={{ height: bar.curr }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── 4. Full-Width Card: 12 Months Support ── */}
          <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xs overflow-hidden card-hover">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-7 sm:p-10 items-center">
              {/* Left copy */}
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                  <span>12 months support</span>
                </span>
                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                  Direct with your lead consultant
                </h3>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  A named lead consultant runs your report from the first call and answers your auditor&apos;s questions for 12 months, through audit and Companies House filing.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <CheckIcon />
                    <span>Email help with your auditor&apos;s questions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckIcon />
                    <span>A review call on your draft before sign-off</span>
                  </li>
                </ul>
              </div>

              {/* Right support timeline grid (branded replacement for competitor Trustpilot reviews) */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-[#f4f8f5] border border-slate-200/90 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Included for 12 months
                    </p>
                    <span className="shrink-0 rounded-full bg-white border border-emerald-200 px-3 py-1 text-[11px] font-semibold text-emerald-800">
                      Named lead consultant
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {supportMilestones.map((m) => (
                      <div
                        key={m.step}
                        className="rounded-xl bg-white border border-slate-200/80 p-4 shadow-xs"
                      >
                        <span className="inline-block text-[11px] font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md mb-2">
                          {m.step}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900">{m.title}</h4>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">{m.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
