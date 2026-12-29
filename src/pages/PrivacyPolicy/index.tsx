import { useState } from "react";

const sections = [
  {
    title: "Introduction",
    paragraphs: [
      "At Kliniq, your privacy matters to us. This policy explains how we collect, use, store, and protect your personal and medical information when you use our application and healthcare services.",
    ],
  },
  {
    title: "Information We Collect",
    intro: "To provide our services, we may collect:",
    bullets: [
      "Personal Details: Name, date of birth, gender, phone number, email address, and residential address.",
      "Medical Information: Medical history, symptoms, diagnoses, allergies, prescriptions, treatment plans, vital signs, and laboratory results.",
      "Appointment Information: Booking history, consultation details, preferred doctors, and follow-up records.",
      "Payment Information: Transaction references, payment history, billing details, and payment status.",
      "Technical Information: Device details, IP address, login records, and app usage information.",
    ],
  },
  {
    title: "How We Use Your Information",
    intro: "We use your information to:",
    bullets: [
      "Create and manage patient accounts.",
      "Book and manage appointments.",
      "Maintain electronic medical records.",
      "Provide prescriptions, diagnoses, and laboratory results.",
      "Process payments and maintain transaction records.",
      "Send appointment reminders and important service updates.",
      "Improve our services and comply with legal requirements.",
    ],
  },
  {
    title: "Information Sharing and Confidentiality",
    paragraphs: [
      "Your personal and medical information is confidential. We do not sell your information.",
      "However, relevant information may be shared with authorised doctors, healthcare professionals, laboratories, payment providers, and technology service providers when necessary to deliver our services or comply with legal obligations.",
      "Access to medical records is restricted to authorised personnel with legitimate responsibilities.",
    ],
  },
  {
    title: "Data Protection and Storage",
    paragraphs: [
      "We implement appropriate technical and organisational security measures to protect your information against unauthorised access, loss, misuse, or disclosure.",
      "Your information will only be retained for as long as necessary to provide healthcare services, maintain medical records, and meet applicable legal and regulatory requirements.",
      "Payments may be processed through authorised third-party payment providers, who may handle your payment details under their own security and privacy arrangements.",
    ],
  },
  {
    title: "Your Privacy Rights",
    intro: "Subject to applicable laws, you have the right to:",
    bullets: [
      "Access your personal information.",
      "Request corrections to inaccurate information.",
      "Request deletion where legally permissible.",
      "Withdraw consent where processing is based on consent.",
      "Object to certain processing activities.",
      "Request a copy of your information where applicable.",
      "Lodge a complaint with the relevant data protection authority.",
    ],
    closing:
      "Where children's information is involved, parents or legally authorised guardians may manage the relevant information in accordance with applicable laws.",
  },
  {
    title: "Updates and Contact Information",
    paragraphs: [
      "We may update this Privacy Policy when necessary. Significant changes will be communicated through the application or other appropriate channels.",
      "For privacy-related questions, complaints, or requests, please contact:",
    ],
    contact: true,
  },
];

export function PrivacyPolicyPage() {
  const [openSection, setOpenSection] = useState(0);

  return (
    <div className="mx-auto max-w-5xl py-5 text-[#10224f] sm:py-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500">
        <a href="/" className="hover:text-blue-700">Home</a>
        <span className="mx-2">/</span>
        <span>Help &amp; legal</span>
        <span className="mx-2">/</span>
        <span className="font-medium text-blue-700">Privacy Policy</span>
      </nav>

      <div className="mb-8">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
            Your health information, handled with care
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#10224f] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Learn how Kliniq collects, uses, and protects your personal and medical information.
          </p>
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="rounded-2xl border border-slate-200 bg-white p-4 lg:sticky lg:top-28">
          <h2 className="mb-3 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            In this policy
          </h2>
          <nav aria-label="Policy sections" className="grid gap-1">
            {sections.map((section, index) => (
              <button
                key={section.title}
                type="button"
                aria-current={openSection === index ? "location" : undefined}
                onClick={() => setOpenSection(index)}
                className={`flex w-full items-start gap-3 rounded-lg px-2.5 py-2.5 text-left text-xs transition-colors ${
                  openSection === index
                    ? "bg-blue-50 font-semibold text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-[#10224f]"
                }`}
              >
                <span className="shrink-0 text-[11px] font-bold text-blue-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{section.title}</span>
              </button>
            ))}
          </nav>
        </aside>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-2 flex items-center gap-3 border-b border-slate-100 pb-5">
            <div aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-xl text-blue-700">
              ♧
            </div>
            <div>
              <h2 className="text-base font-bold text-[#142653]">Your privacy matters</h2>
              <p className="mt-1 text-xs text-slate-500">Select a heading to read each section.</p>
            </div>
          </div>

          <div>
            {sections.map((section, index) => {
              const isOpen = openSection === index;
              const panelId = `privacy-section-${index + 1}`;

              return (
                <article key={section.title} className="border-b border-slate-100 last:border-b-0">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenSection(isOpen ? -1 : index)}
                      className="flex w-full items-center gap-3 py-4 text-left"
                    >
                      <span className="w-6 shrink-0 text-xs font-bold text-blue-700">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 text-sm font-semibold text-[#142653]">{section.title}</span>
                      <span className={`grid size-6 shrink-0 place-items-center rounded-full bg-slate-50 text-xs text-slate-500 transition-transform ${isOpen ? "rotate-180 bg-blue-50 text-blue-700" : ""}`} aria-hidden="true">
                        ⌄
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={panelId} className="pb-5 pl-9 pr-2 text-[13px] leading-6 text-slate-600 sm:pl-9">
                      {section.intro && <p className="mb-2">{section.intro}</p>}
                      {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mb-2 last:mb-0">{paragraph}</p>)}
                      {section.bullets && (
                        <ul className="my-2 list-disc space-y-1 pl-5">
                          {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                        </ul>
                      )}
                      {section.closing && <p className="mt-3">{section.closing}</p>}
                      {section.contact && (
                        <address className="mt-3 not-italic">
                          <p className="font-semibold text-[#142653]">Kliniq</p>
                          <p>Email: <a className="text-blue-700 hover:underline" href="mailto:KLINIQ@GMAIL.COM">KLINIQ@GMAIL.COM</a> / <a className="text-blue-700 hover:underline" href="mailto:CUSTOMERCARE@KLINIQ.COM">CUSTOMERCARE@KLINIQ.COM</a></p>
                          <p>Phone: [Official Phone Number]</p>
                          <p>Address: [Clinic Address]</p>
                          <p className="mt-3">Your privacy, health, and trust are important to us. Thank you for choosing Kliniq.</p>
                        </address>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-xs leading-5 text-slate-600">
            <span aria-hidden="true" className="text-base text-blue-700">ⓘ</span>
            <p><span className="font-semibold text-[#10224f]">Questions about your privacy?</span><br />Contact us at <a className="font-medium text-blue-700 hover:underline" href="mailto:KLINIQ@GMAIL.COM">KLINIQ@GMAIL.COM</a> or <a className="font-medium text-blue-700 hover:underline" href="mailto:CUSTOMERCARE@KLINIQ.COM">CUSTOMERCARE@KLINIQ.COM</a>.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
