"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/services";
import EnquiryFormSection from "./EnquiryFormSection";
import HomepageFAQ from "./HomepageFAQ";
import BookingModal from "./BookingModal";

export default function HomepageView() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>("CARBON_FOOTPRINT");
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const handleSelectServiceAndScroll = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col bg-white text-slate-900">
      {/* ── SECTION 2: HERO SECTION ───────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 bg-gradient-to-b from-[#f4f8f5] via-emerald-50/20 to-white border-b border-slate-100">
        {/* Subtle ambient blur */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-emerald-100/40 via-teal-50/20 to-transparent blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-emerald-200/90 shadow-sm text-xs font-semibold text-emerald-900 mb-8 hover:border-emerald-300 transition-colors">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
            </span>
            <span>UK Carbon Consultancy</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-600 font-medium">Experienced UK Carbon Consultants</span>
          </div>

          {/* Exact Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.12]">
            Audit-Ready Carbon Reporting for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-emerald-800 to-forest-900">
              UK Commercial Success
            </span>
          </h1>

          {/* Exact Supporting Copy */}
          <div className="mt-6 max-w-3xl mx-auto space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            <p>
              Win high-value government tenders with professionally prepared PPN 006 Carbon Reduction Plans and get support with your SECR reporting obligations — delivered by experienced UK carbon consultants.
            </p>
            <p className="text-slate-500 text-sm sm:text-base">
              From carbon footprint calculations and Scope 3 assessments to reduction plans, embodied carbon reports and Life Cycle Assessments, we make complex carbon reporting clearer and easier to manage.
            </p>
          </div>

          {/* Two CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-base px-8 py-4 shadow-lg shadow-emerald-900/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>Get a Tailored Quote</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>

            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-50 text-slate-700 font-semibold text-base px-8 py-4 border border-slate-200 shadow-sm transition-colors"
            >
              <span>View Our Services</span>
              <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>

          {/* Qualified Display Pillars */}
          <div className="mt-12 pt-8 border-t border-slate-100 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                ⏱
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Typical turnaround: 5–10 business days</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Dependent on project scope and data availability.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                🇬🇧
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">UK-focused carbon reporting support</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Aligned with DEFRA/DESNZ factors &amp; UK regulations.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                📋
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Evidence-supported structured reporting</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Transparent calculation trails for review &amp; audit.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: WHAT BRINGS YOU HERE? ───────────────────────────────── */}
      <section className="py-24 bg-[#f4f8f5] border-b border-slate-200/80 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100/70 px-3.5 py-1 rounded-full border border-emerald-200">
              Find Your Solution
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
              What brings you here?
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Choose the situation that best describes your requirements. We&apos;ll help you identify the right carbon reporting support.
            </p>
          </div>

          {/* Seven Selectable Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service) => {
              const isSelected = selectedServiceId === service.id;
              return (
                <div
                  key={service.id}
                  onClick={() => handleSelectServiceAndScroll(service.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handleSelectServiceAndScroll(service.id);
                    }
                  }}
                  className={`group relative flex flex-col justify-between p-6 rounded-2xl cursor-pointer transition-all duration-200 border text-left ${
                    isSelected
                      ? "bg-white border-emerald-600 ring-2 ring-emerald-600/30 shadow-md translate-y-[-2px]"
                      : "bg-white hover:bg-slate-50/80 border-slate-200/90 shadow-xs hover:border-emerald-300 hover:shadow-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                        {service.number}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {service.situation}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-700 group-hover:text-emerald-800 flex items-center gap-1.5">
                      <span>{isSelected ? "Selected ✓" : "Select this requirement"}</span>
                      <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {service.turnaround.split("(")[0].trim()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs text-slate-500">
            Clicking an option saves your requirement and carries it directly into our tailored quote form below.
          </p>
        </div>
      </section>

      {/* ── SECTION 4: CUSTOMER PROBLEM SECTION ───────────────────────────── */}
      <section className="py-24 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
              The Reality of Compliance
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4 leading-tight">
              Carbon reporting requirements can create real pressure on your business.
            </h2>
            <p className="text-base text-slate-600 mt-4 leading-relaxed">
              Whether you are preparing a major public tender submission or satisfying mandatory statutory disclosures, delay and incomplete documentation carry genuine commercial risk.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Problem 1 */}
            <div className="p-8 rounded-2xl bg-[#f4f8f5] border border-slate-200/90 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-lg mb-6">
                  01
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Deadlines approaching
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Tender submission dates and annual Companies House financial year-end deadlines arrive quickly. Scrambling to assemble fuel bills, utility statements, and supply-chain records in the final days causes unnecessary stress and risks missing submission cut-offs.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-emerald-200/60 text-xs text-slate-500">
                <strong>Commercial impact:</strong> Disqualification from procurement frameworks or missed statutory compliance windows.
              </div>
            </div>

            {/* Problem 2 */}
            <div className="p-8 rounded-2xl bg-[#f4f8f5] border border-slate-200/90 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-lg mb-6">
                  02
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Unclear reporting requirements
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Navigating the differences between PPN 006 requirements, SECR thresholds, and Scope 3 categories is challenging for non-specialists. Many businesses are unsure which emissions scopes apply, which conversion factors to use, or what constitutes an audit-ready declaration.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-emerald-200/60 text-xs text-slate-500">
                <strong>Commercial impact:</strong> Misaligned reporting boundaries, wasted internal hours, and reports that fail procurement checks.
              </div>
            </div>

            {/* Problem 3 */}
            <div className="p-8 rounded-2xl bg-[#f4f8f5] border border-slate-200/90 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-lg mb-6">
                  03
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Lack of supporting evidence &amp; confidence
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Black-box software generators often produce numbers without transparent audit trails or referenced calculation workings. When procurement evaluators or statutory auditors ask for the underlying activity data and methodology, teams struggle to provide defensible evidence.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-emerald-200/60 text-xs text-slate-500">
                <strong>Commercial impact:</strong> Failed procurement scoring, reputational exposure, and director liability on signed declarations.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: OUR SOLUTION ───────────────────────────────────────── */}
      <section className="py-24 bg-[#f4f8f5] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100/70 px-3.5 py-1 rounded-full border border-emerald-200">
                Consultant-Led Delivery
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4 leading-tight">
                Carbon Reports, Reduction Plans &amp; Compliance: Done For You
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                You do not need to become a carbon reporting specialist to satisfy procurement and regulatory requirements. Carbon Pinnacle Group provides complete, consultant-led carbon accounting support from initial data intake to final executive presentation.
              </p>
              <div className="mt-8">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm px-7 py-3.5 shadow-sm transition-all"
                >
                  <span>Discuss Your Project Scope</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-md">
                <h3 className="text-lg font-bold text-slate-900 mb-6">
                  How Carbon Pinnacle Group handles your complete reporting journey:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      step: "01",
                      title: "Understand reporting requirements",
                      desc: "We clarify the exact compliance standards, procurement criteria, or statutory thresholds applicable to your organisation.",
                    },
                    {
                      step: "02",
                      title: "Establish correct reporting scope",
                      desc: "We define precise organisational and operational boundaries across Scope 1, 2, and applicable Scope 3 categories.",
                    },
                    {
                      step: "03",
                      title: "Organise relevant business information",
                      desc: "We supply clear intake templates and assist your team in collating fuel, energy, travel, and material records without disruption.",
                    },
                    {
                      step: "04",
                      title: "Calculate applicable emissions",
                      desc: "We compute your footprint using official UK government (DEFRA/DESNZ) emission conversion factors and recognised protocols.",
                    },
                    {
                      step: "05",
                      title: "Prepare structured carbon reports",
                      desc: "We author complete, professionally formatted documentation ready for director sign-off, Companies House, or tender portals.",
                    },
                    {
                      step: "06",
                      title: "Identify reduction opportunities",
                      desc: "We highlight practical, commercially sensible operational decarbonisation opportunities to lower your long-term footprint.",
                    },
                    {
                      step: "07",
                      title: "Understand your reporting results",
                      desc: "We walk your leadership team through the calculations so you understand every figure and can discuss findings confidently.",
                    },
                    {
                      step: "★",
                      title: "Zero software burden",
                      desc: "No expensive recurring SaaS licences to learn or manage. You receive dedicated senior consultant expertise on a fixed-fee basis.",
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-[#f4f8f5] border border-slate-100 flex items-start gap-3">
                      <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        {item.step}
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 leading-snug">{item.title}</h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: OUR SERVICES ───────────────────────────────────────── */}
      <section id="services" className="py-24 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
              Consultancy Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
              Our Services
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Seven distinct carbon accounting and consultancy services designed to satisfy statutory compliance, commercial procurement, and project-specific requirements.
            </p>
          </div>

          {/* Seven Individual Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between bg-[#f4f8f5] rounded-3xl p-8 border border-slate-200/90 shadow-sm card-hover hover:border-emerald-500/50 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100/80 text-emerald-900 border border-emerald-200">
                      {service.tag}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Customer Problem & How We Help Block */}
                  <div className="mt-6 space-y-3 pt-4 border-t border-slate-200">
                    <div className="text-xs">
                      <span className="font-bold text-slate-900 block mb-0.5">Customer Problem:</span>
                      <span className="text-slate-600">{service.problem}</span>
                    </div>

                    <div className="text-xs">
                      <span className="font-bold text-emerald-800 block mb-0.5">How Carbon Pinnacle Group Helps:</span>
                      <span className="text-slate-700">{service.howWeHelp}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-slate-500">
                    Turnaround: {service.turnaround.split("(")[0].trim()}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectServiceAndScroll(service.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-900 group-hover:underline"
                  >
                    <span>{service.ctaText}</span>
                    <span>&rarr;</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick guidance note */}
          <div className="mt-12 text-center">
            <p className="text-xs text-slate-500">
              Unsure which service matches your exact requirement?{" "}
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(true)}
                className="text-emerald-800 font-bold hover:underline"
              >
                Book a 30-minute scoping call
              </button>{" "}
              or select any service to carry it into our enquiry form.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: WHY CARBON PINNACLE GROUP? ─────────────────────────── */}
      <section className="py-24 bg-[#f4f8f5] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100/70 px-3.5 py-1 rounded-full border border-emerald-200">
              Consultancy Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
              Professional support. Clear reporting. Practical outcomes.
            </h2>
            <p className="text-base text-slate-600 mt-4 leading-relaxed">
              We focus on delivering defensible calculations, transparent methodology, and responsive client service that enables UK businesses to succeed commercially.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Clear project scope",
                desc: "Every engagement begins with an agreed, transparent boundary definition. You know exactly which emissions categories, sites, and operational activities are included before work begins.",
                icon: "📐",
              },
              {
                title: "Evidence-supported calculations",
                desc: "All computed figures reference published official UK conversion factors (DEFRA/DESNZ) or internationally standard datasets, complete with formulas and activity data trails.",
                icon: "📊",
              },
              {
                title: "UK reporting knowledge",
                desc: "Our consultants understand the nuances of UK procurement rules (PPN 006/21), Companies Act SECR thresholds, and NHS framework environmental evaluation criteria.",
                icon: "🇬🇧",
              },
              {
                title: "Structured documentation",
                desc: "We deliver executive-ready PDF documentation formatted specifically to facilitate internal board review, statutory filings, and external auditor verification.",
                icon: "📄",
              },
              {
                title: "Practical support throughout",
                desc: "You work directly with an experienced UK carbon consultant who assists your team through data gathering, answers technical questions, and reviews results with you.",
                icon: "🤝",
              },
              {
                title: "Predictable commercial outcomes",
                desc: "Fixed-price proposals without scope creep or ongoing SaaS subscriptions. Fast turnaround aligned to your commercial tender or reporting deadlines.",
                icon: "🎯",
              },
            ].map((pillar, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-7 border border-slate-200/90 shadow-xs card-hover">
                <div className="text-2xl mb-3">{pillar.icon}</div>
                <h3 className="text-lg font-bold text-slate-900">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: HOW IT WORKS ───────────────────────────────────────── */}
      <section id="how-it-works" className="py-24 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
              Clear 5-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
              How It Works
            </h2>
            <p className="text-base text-slate-600 mt-3">
              A transparent, structured process designed to minimise demands on your internal operations.
            </p>
          </div>

          {/* Attractive Visual Step Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {[
              {
                step: "01",
                title: "Tell us what you need",
                desc: "Complete our quick quote form or join a 30-minute scoping call to share your reporting goals, tender specifications, and timeline.",
              },
              {
                step: "02",
                title: "We define the scope",
                desc: "We confirm your statutory or tender reporting boundaries, recommend the right service, and issue a clear, fixed-price proposal.",
              },
              {
                step: "03",
                title: "We review your data",
                desc: "We supply our structured data template, guide your record collation, and review your utility, fleet, and spend records for completeness.",
              },
              {
                step: "04",
                title: "We prepare your report",
                desc: "Our carbon specialists calculate emissions using DEFRA conversion factors, apply GHG Protocol methodologies, and author your report.",
              },
              {
                step: "05",
                title: "We deliver the work",
                desc: "Receive your audit-ready Carbon Reduction Plan or compliance report, signed off and formatted for immediate submission.",
              },
            ].map((step, idx) => (
              <div
                key={idx}
                className="bg-[#f4f8f5] rounded-2xl p-6 border border-slate-200/90 shadow-xs relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-md">
                      Step {step.step}
                    </span>
                    {idx < 4 && (
                      <span className="hidden md:inline text-slate-300 font-bold text-sm">
                        &rarr;
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA After Section */}
          <div className="text-center mt-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm px-8 py-3.5 shadow-sm transition-all"
            >
              <span>Start Step 01: Request Your Tailored Proposal</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── SECTION 9: METHODOLOGY & REPORTING CONFIDENCE ─────────────────── */}
      <section id="methodology" className="py-24 bg-[#f4f8f5] border-b border-slate-200 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100/70 px-3.5 py-1 rounded-full border border-emerald-200">
              Technical Credibility &amp; Rigour
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
              A clear, documented approach to carbon reporting
            </h2>
            <p className="text-base text-slate-600 mt-4 leading-relaxed">
              Every carbon calculation we perform is grounded in published UK government datasets, internationally recognized protocols, and transparent audit trails.
            </p>
          </div>

          {/* Three Important Elements */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm mb-4">
                01
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                DEFRA and DESNZ conversion factors
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Use applicable UK government greenhouse gas conversion factors (published annually by the Department for Energy Security and Net Zero and DEFRA) for all relevant electricity, fuel, freight, travel, and waste calculations.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm mb-4">
                02
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                GHG Protocol-aligned approach
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Use an approach aligned with the Greenhouse Gas Protocol Corporate Standard for organisational greenhouse gas accounting where applicable, establishing consistent operational control and equity share accounting boundaries.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm mb-4">
                03
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                SECR support
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Support qualifying UK organisations with relevant Streamlined Energy and Carbon Reporting obligations under the Companies Act 2006, including energy intensity ratios, prior-year comparisons, and energy efficiency narratives.
              </p>
            </div>
          </div>

          {/* Rigour Details: Boundaries, Scopes, Assumptions & Evidence */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6">
              Core Principles of Our Reporting Methodology:
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-emerald-600 mt-2 shrink-0" />
                <div>
                  <strong className="text-slate-900 block">Reporting boundaries:</strong>
                  We clearly specify organisational boundaries (operational control, financial control, or equity share) and operational boundaries (Scopes 1, 2, and defined Scope 3 categories).
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-emerald-600 mt-2 shrink-0" />
                <div>
                  <strong className="text-slate-900 block">Emissions scopes:</strong>
                  Scope 1 (direct fuels, gas, fleet), Scope 2 (purchased electricity under location-based and market-based methods), and Scope 3 value-chain categories are explicitly segregated.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-emerald-600 mt-2 shrink-0" />
                <div>
                  <strong className="text-slate-900 block">Supporting activity data:</strong>
                  All calculations map directly to actual consumption metrics (kWh, litres, passenger-kilometres, spend) gathered from audited utility records and billing receipts.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-emerald-600 mt-2 shrink-0" />
                <div>
                  <strong className="text-slate-900 block">Documented assumptions:</strong>
                  Where data gaps require estimation (such as proxy mileage or expense-based factors), we document the estimation methodology and justification with complete transparency.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-emerald-600 mt-2 shrink-0" />
                <div>
                  <strong className="text-slate-900 block">Relevant calculation methodologies:</strong>
                  Every conversion formula, global warming potential (GWP) factor, and source reference is clearly tabulated to enable external scrutiny.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-emerald-600 mt-2 shrink-0" />
                <div>
                  <strong className="text-slate-900 block">Evidence &amp; reporting transparency:</strong>
                  Our final deliverables include calculation sheets, conversion factor tables, and data traceability matrices to support governance and procurement audits.
                </div>
              </div>
            </div>

            {/* Crucial Required Statement Callout */}
            <div className="mt-8 p-5 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-xs sm:text-sm text-emerald-950">
              <p className="font-bold mb-1">
                &ldquo;We prepare structured, evidence-supported carbon reports designed to facilitate internal review, external audit and independent verification.&rdquo;
              </p>
              <p className="text-emerald-800 text-xs mt-1">
                Note: Independent verification or third-party assurance (such as ISO 14064-3 audits) is conducted as a separate external assurance process. For embodied carbon and Life Cycle Assessment services, we apply recognised project-specific standards (e.g. RICS Professional Standard and ISO 14040/44) rather than organisational GHG accounting frameworks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: WHO WE HELP ──────────────────────────────────────── */}
      <section className="py-24 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
              Our Clients
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
              Who We Help
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              We provide tailored carbon reporting support for commercial organisations across the United Kingdom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "UK SMEs",
                desc: "Growing commercial businesses looking to measure their operational carbon footprint, build credibility with key clients, and establish practical reduction targets without prohibitive consultancy overheads.",
                badge: "Commercial Growth",
              },
              {
                title: "Public-sector suppliers",
                desc: "Suppliers actively bidding for UK central government, NHS England, and Ministry of Defence framework contracts who need compliant PPN 006 Carbon Reduction Plans to avoid tender disqualification.",
                badge: "Tenders & Frameworks",
              },
              {
                title: "Contractors & Tier-1 partners",
                desc: "Main contractors and specialist trade sub-contractors required to provide audited carbon emissions data, Scope 3 reporting, and site-level energy data for major infrastructure bids.",
                badge: "Supply Chain",
              },
              {
                title: "Construction & property businesses",
                desc: "Developers, architects, and quantity surveyors requiring upfront embodied carbon calculations, whole-life carbon assessments, and planning submission documentation.",
                badge: "Built Environment",
              },
              {
                title: "Organisations with reporting obligations",
                desc: "Large UK enterprises, quoted companies, and LLPs meeting Companies Act thresholds that require end-to-end SECR compilation and Directors' Report disclosures.",
                badge: "Statutory Compliance",
              },
              {
                title: "Businesses facing supply-chain requirements",
                desc: "Suppliers facing stringent ESG questionnaires, CDP requests, or carbon baseline disclosures from multinational corporate buyers and corporate tenders.",
                badge: "ESG Due Diligence",
              },
            ].map((client, idx) => (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-[#f4f8f5] border border-slate-200/90 shadow-xs card-hover flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 inline-block mb-3">
                    {client.badge}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{client.title}</h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {client.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 11: FREQUENTLY ASKED QUESTIONS ───────────────────────── */}
      <section id="faqs" className="py-24 bg-[#f4f8f5] border-b border-slate-200 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100/70 px-3.5 py-1 rounded-full border border-emerald-200">
              Clear Answers
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Transparent, professional guidance on UK carbon regulations, PPN 006 requirements, turnaround times, and report verification.
            </p>
          </div>

          <HomepageFAQ />
        </div>
      </section>

      {/* ── SECTION 12: FINAL CALL TO ACTION ──────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-forest-950 via-slate-900 to-forest-950 text-white relative overflow-hidden border-b border-slate-800">
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-6 border border-emerald-500/30">
            <span>UK Carbon Consultancy</span>
            <span>•</span>
            <span>Fixed-Price Proposals</span>
          </div>

          {/* Exact Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Make your carbon reporting clearer and more manageable.
          </h2>

          {/* Exact Supporting Text */}
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Tell us what you need to achieve. We&apos;ll discuss the right service and provide a tailored quote.
          </p>

          {/* Two Required CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-base px-8 py-4 shadow-xl shadow-emerald-950 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Get a Tailored Quote</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>

            <button
              type="button"
              onClick={() => setIsBookingModalOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-600 hover:border-slate-400 hover:bg-white/10 text-white font-semibold text-base px-8 py-4 transition-colors"
            >
              <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5" />
              </svg>
              <span>Book a Call</span>
            </button>
          </div>

          <p className="mt-6 text-xs text-slate-400">
            Booking calendar connects directly to our senior consultants. 30-minute scoping call • No obligation.
          </p>
        </div>
      </section>

      {/* ── SECTION 13: CONTACT / ENQUIRY FORM ────────────────────────────── */}
      <EnquiryFormSection
        selectedServiceId={selectedServiceId}
        onServiceSelect={(id) => setSelectedServiceId(id)}
      />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}
