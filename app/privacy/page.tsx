import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Carbon Pinnacle Group",
  description:
    "Carbon Pinnacle Group privacy policy explaining how we collect, store, and process business and contact information in compliance with UK GDPR and data protection laws.",
};

export default function PrivacyPage() {
  return (
    <main className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 pb-8 border-b border-slate-200">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 mb-4"
          >
            &larr; Return to Home
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Last updated: November 2026 | Carbon Pinnacle Group Ltd
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-slate-700 space-y-8 text-sm sm:text-base leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">1. Overview &amp; Data Controller</h2>
            <p>
              Carbon Pinnacle Group Ltd (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting the privacy and security of your business and personal data. This privacy notice explains how we collect, handle, and store information provided through our website, enquiry forms, and commercial client engagements in full compliance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">2. Information We Collect</h2>
            <p>When you interact with our website or request a tailored quote, we may collect:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Contact information:</strong> Full name, business email address, direct telephone number.</li>
              <li><strong>Company details:</strong> Registered business name, industry sector, operational scale.</li>
              <li><strong>Enquiry requirements:</strong> Carbon reporting requirements, procurement tender deadlines, Scope 1–3 data notes, and project specifications.</li>
              <li><strong>Technical telemetry:</strong> Standard web analytics including browser type, referring pages, and device information to maintain site performance.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">3. How We Use Your Information</h2>
            <p>We process your data strictly for legitimate commercial purposes, including:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Preparing tailored proposals and scoping carbon consultancy requirements.</li>
              <li>Communicating with you regarding your enquiry, deadline, or appointment booking.</li>
              <li>Executing carbon accounting assessments, PPN 006 plans, and SECR compliance files.</li>
              <li>Maintaining statutory financial and business records as required under UK legislation.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">4. Client Confidentiality &amp; Data Security</h2>
            <p>
              All energy, utility, fleet, and operational activity data shared with Carbon Pinnacle Group for carbon calculation purposes is treated as strictly confidential. We maintain enterprise-grade technical and organisational security measures. We do not sell, rent, or trade your data to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">5. Your Statutory Rights</h2>
            <p>
              Under UK GDPR, you have the right to request access to the personal data we hold about you, request rectification of inaccurate records, request erasure where applicable, and object to processing. To exercise these rights, please contact our data privacy officer at <a href="mailto:privacy@carbonpinnacle.co.uk" className="text-emerald-700 underline">privacy@carbonpinnacle.co.uk</a>.
            </p>
          </section>

          <section className="pt-6 border-t border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-3">6. Contacting Us</h2>
            <p>
              If you have any questions regarding this Privacy Policy or our data handling practices, please write to:
            </p>
            <p className="mt-2 text-slate-800 font-medium">
              Carbon Pinnacle Group Ltd<br />
              12 St James&apos;s Square, Mayfair, London, SW1Y 4RB<br />
              Email: <a href="mailto:info@carbonpinnacle.co.uk" className="text-emerald-700 underline">info@carbonpinnacle.co.uk</a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
