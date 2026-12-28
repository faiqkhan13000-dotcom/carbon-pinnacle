export default function SECRReportChart() {
  const rows = [
    {
      label: "UK energy use",
      unit: "(kWh)",
      thisYearWidth: "70%",
      lastYearWidth: "90%",
    },
    {
      label: "Scope 1",
      unit: "(tCO₂e)",
      thisYearWidth: "56%",
      lastYearWidth: "74%",
    },
    {
      label: "Scope 2, location-based",
      unit: "(tCO₂e)",
      thisYearWidth: "42%",
      lastYearWidth: "54%",
    },
    {
      label: "Scope 3, business travel",
      unit: "(tCO₂e)",
      thisYearWidth: "28%",
      lastYearWidth: "35%",
    },
    {
      label: "Intensity ratio",
      unit: "(tCO₂e per £m)",
      thisYearWidth: "46%",
      lastYearWidth: "63%",
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[540px] pt-8 pb-10 pr-2 sm:pr-6 pl-2 sm:pl-4">
      {/* Subtle brand ambient glow behind card stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-10 bottom-8 rounded-3xl bg-gradient-to-tr from-emerald-200/35 via-emerald-100/20 to-teal-100/25 blur-2xl"
      />

      {/* Tilted Calculation Workbook background card */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 w-[64%] sm:w-[58%] rotate-[2.5deg] overflow-hidden rounded-xl border border-emerald-900/15 bg-white shadow-[0_18px_40px_-18px_rgba(6,78,59,0.22)]"
      >
        <div className="flex items-center gap-2 bg-gradient-to-r from-emerald-800 via-emerald-900 to-forest-950 px-4 py-2.5 text-[11px] font-semibold tracking-wide text-white/95">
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
        <div className="divide-y divide-slate-200/80 bg-white">
          {[0, 1, 2, 3, 4].map((row) => (
            <div key={row} className="grid h-7 grid-cols-3 divide-x divide-slate-200/80">
              <div className="bg-[#f4f8f5]" />
              <div />
              <div />
            </div>
          ))}
        </div>
      </div>

      {/* Main Directors' Report white card */}
      <div className="relative z-10 mt-10 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-24px_rgba(6,78,59,0.18)]">
        {/* Top brand accent strip */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-emerald-600 via-emerald-700 to-forest-900"
        />

        <div className="p-6 sm:p-8">
          {/* Card top meta */}
          <div className="flex items-start justify-between gap-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-800">
              Directors&apos; Report
            </span>
            <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
              Example layout
            </span>
          </div>

          {/* Title */}
          <p className="mt-2.5 max-w-[340px] text-xl sm:text-[22px] font-extrabold leading-snug tracking-tight text-slate-900">
            Streamlined energy and carbon report
          </p>

          {/* Column headers & chart rows */}
          <div className="mt-6">
            <div className="grid grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)_minmax(0,1fr)] items-end gap-3 border-b border-slate-200 pb-2.5 text-xs font-bold">
              <span className="sr-only">Metric</span>
              <span />
              <span className="text-emerald-800">This year</span>
              <span className="text-slate-500">Last year</span>
            </div>

            <div className="divide-y divide-slate-100">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-3 py-3.5"
                >
                  <div className="min-w-0 text-[13px] leading-snug text-slate-800">
                    <span className="font-semibold">{row.label}</span>{" "}
                    <span className="text-[11px] font-medium text-slate-400 whitespace-nowrap">
                      {row.unit}
                    </span>
                  </div>

                  {/* This year bar */}
                  <div className="flex items-center">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-700"
                        style={{ width: row.thisYearWidth }}
                      />
                    </div>
                  </div>

                  {/* Last year bar */}
                  <div className="flex items-center">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-slate-300"
                        style={{ width: row.lastYearWidth }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Subtle placeholder narrative lines */}
          <div className="mt-5 space-y-2.5 pr-8" aria-hidden="true">
            <div className="h-2 w-full rounded-full bg-slate-200/80" />
            <div className="h-2 w-[84%] rounded-full bg-slate-200/80" />
            <div className="h-2 w-[62%] rounded-full bg-slate-200/80" />
          </div>
        </div>
      </div>

      {/* Floating bottom-right verification badge */}
      <div className="relative z-20 -mt-8 ml-auto mr-0 sm:-mr-3 flex w-fit items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 shadow-[0_14px_32px_-12px_rgba(6,78,59,0.2)]">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-200/80 bg-emerald-50 text-emerald-700">
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
            />
          </svg>
        </div>
        <div className="text-xs leading-tight">
          <p className="font-bold text-slate-900">Every figure traced</p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            to a bill or mileage record
          </p>
        </div>
      </div>
    </div>
  );
}
