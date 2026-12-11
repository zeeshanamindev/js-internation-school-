import { useState } from "react";
import {
  Wifi,
  FileText,
  Award,
  Users,
  Landmark,
  ExternalLink,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";

const TABS = [
  { id: "mandatory", label: "Mandatory Disclosure", icon: Wifi },
  { id: "documents", label: "Documents & Information", icon: FileText },
  { id: "results", label: "Results and Academics", icon: Award },
  { id: "staff", label: "Staff Details", icon: Users },
  { id: "infrastructure", label: "School Infrastructure", icon: Landmark },
];

const MANDATORY_ROWS = [
  {
    sl: "1.",
    information: "Name of School",
    details: "J.S. International School",
    alignRight: true,
    boldInfo: true,
    boldDetails: true,
  },
  {
    sl: "2.",
    information: "Complete Address with Pin code",
    details:
      "Vill- Berachampa(Kaukepara), P.O- Debalaya, P.S- Deganga, Dist.- 24 Parganas(N), Pin- 743424, West Bengal",
    alignRight: true,
    boldInfo: false,
    boldDetails: true,
  },
  {
    sl: "3.",
    information: "Principal Name",
    details: "NEEPA QUAZI",
    alignRight: true,
    boldInfo: false,
    boldDetails: true,
  },
  {
    sl: "4.",
    information: "Principal Qualification",
    details: "M.Com, B.Ed",
    alignRight: true,
    boldInfo: false,
    boldDetails: true,
  },
  {
    sl: "5.",
    information: "School E-mail Id",
    details: "masumems786@gmail.com",
    alignRight: true,
    boldInfo: false,
    boldDetails: true,
  },
  {
    sl: "6.",
    information: "Contact Details",
    details: "9734322339 / 7407209101",
    alignRight: true,
    boldInfo: false,
    boldDetails: true,
  },
  {
    sl: "7.",
    information: "School Website",
    details: "https://jsinternationalschool.in",
    href: "https://jsinternationalschool.in",
    alignRight: true,
    boldInfo: false,
    boldDetails: true,
    isLink: true,
  },
];

const DOCUMENT_ROWS = [
{
    sl: "1.",
    information:
      "Copies of affiliation/upgradation letter and recent extension of affiliation, if any",
    actionText: "Yes/View",
    pdfUrl: "/pdf/DOC-20251216-WA0002.pdf",
    boldInfo: true,
  },
  {
    sl: "2.",
    information:
      "Copies of societies/trust/company registration/renewal certificate, as applicable",
    actionText: "Yes/View",
    pdfUrl: null,
    boldInfo: false,
  },
  {
    sl: "3.",
    information:
      "Copy of no objection certificate (NOC) issued, if applicable, by the State Govt./UT",
    actionText: "Yes/View",
    pdfUrl:"pdf/J-S-INTERNATIONAL-SCHOOL-NOC (1).pdf",
    boldInfo: false,
  },
  {
    sl: "4.",
    information:
      "Copies of recognition certificate under RTE act, 2009, and it's renewal if applicable",
    actionText: "Yes/View",
    pdfUrl:"pdf/J-S-INTERNATIONAL-SCHOOL-NOC (1).pdf",
    boldInfo: false,
  },
  {
    sl: "5.",
    information:
      "Copy of valid building safety certificate as per the national building code",
    actionText: "Yes/View",
    pdfUrl: "pdf/BUILDING-SAFETY-CERTIFICATE.pdf",
    boldInfo: false,
  },
  {
    sl: "6.",
    information:
      "Copy of valid fire safety certificate issued by the competent authority",
    actionText: "Yes/View",
    pdfUrl: "pdf/Fire-Safety-Certificate.pdf",
    boldInfo: false,
  },
  {
    sl: "7.",
    information: "Copies of valid water, health, and sanitation certificates",
    actionText: "Yes/View",
    pdfUrl: "pdf/DRINKING-WATER-AND-SANITARY-CERTIFICATE.pdf",
    boldInfo: false,
  },
  {
    sl: "8.",
    information: "Copy of Self Certification by School",
    actionText: "Yes/View",
    pdfUrl: "pdf/SELF-CERTIFICATION-1-1.pdf",
    boldInfo: false,
  },
];

const RESULTS_ROWS = [
  {
    sl: "1.",
    information: "Fee structure of the school",
    details: "Yes/View",
    pdfUrl: "pdf/FEES-STRUCTURE-1.pdf",
  },
  {
    sl: "2.",
    information: "Annual Academic Calendar",
    details: "Yes/View",
    pdfUrl: "pdf/ACADEMIC-CALENDAR.pdf",
  },
  {
    sl: "3.",
    information: "Assessment",
    details: "Yes/View",
    pdfUrl: "pdf/Assessment.pdf",
  },
  {
    sl: "4.",
    information: "List of school management committee (SMC)",
    ddetails: "Yes/View",
    pdfUrl: "pdf/SMC.pdf",
  },
   {
    sl: "5.",
    information: "List of parents’ teachers’ association (PTA) members",
    details: "N/A",
    pdfUrl: "N/A",
  },
  {
    sl: "6.",
    information: "Last three-year result of the board examination as per applicability",
    ddetails: "N/A",
    pdfUrl: "N/A",
  },
];

const STAFF_ROWS = [
  {
    sl: "1.",
    information: "Principal",
    details: "NEEPA QUAZI",
  },
  {
    sl: "2.",
    information: "Total Teachers",
    details: "19",
  },
  {
    sl: "3.",
    information: "PGT",
    details: "04",
  },
  {
    sl: "4.",
    information: "TGT",
    details: "09",
  },
    {
    sl: "3.",
    information: "PRT",
    details: "04",
  },
  {
    sl: "4.",
    information: "Special Educator",
    details: "01",
  },
   {
    sl: "4.",
    information: "	Counsellor and Wellness Teacher",
    details: "01",
  },
];

const INFRASTRUCTURE_ROWS = [
  {
    sl: "1.",
    information: "Total campus area of the school",
    details: "8417 Sq.Mtr",
    pdfUrl: null,
  },
  {
    sl: "2.",
    information: "Number and Size of the Classrooms(in Sq.Mtr)",
    details: "14 (626 Sq.Mtr)",
    pdfUrl: null,
  },
  {
    sl: "3.",
    information: "Number and Size of Labs including Computer Lab(in Sq.Mtr)",
    details: "3 (198 Sq.Mtr)",
    pdfUrl: null,
  },
  {
    sl: "4.",
    information: "Internet Facility",
    details: "Yes",
    pdfUrl: null,
  },
  {
    sl: "5.",
    information: "Infrastructure Details Summary",
    details: "Yes/View",
    pdfUrl: "pdf/INFRASTRUCTURE-DETAILS-2.pdf",
  },
  {
    sl: "4.",
    information: "No. of Girl’s washrooms",
    details: "12 (CWSN-4)",
    pdfUrl: null,
  },
  {
    sl: "4.",
    information: "No. of Boys’ washrooms",
    details: "12 (CWSN-4)",
    pdfUrl: null,
  },
];

function PdfOrYesView({ text = "Yes/View", pdfUrl, onNotice }) {
  if (pdfUrl) {
    return (
      <a
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 transition hover:border-sky-300 hover:bg-sky-100 hover:text-sky-900 sm:text-sm"
      >
        <FileCheck2 size={15} />
        <span>{text}</span>
        <ExternalLink size={13} />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onNotice?.(text)}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-purple-200 bg-purple-50/80 px-3 py-1.5 text-xs font-bold text-[#6b21a8] transition hover:border-purple-300 hover:bg-purple-100 hover:text-[#4c1d95] active:scale-[0.98] sm:text-sm"
    >
      <FileCheck2 size={15} />
      <span>{text}</span>
    </button>
  );
}

export default function MandatoryPublicDisclosure() {
  const [activeTab, setActiveTab] = useState("mandatory");
  const [notice, setNotice] = useState("");

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setNotice("");
  };

  const handlePendingPdfClick = (labelText) => {
    setNotice(
      `"${labelText}" The PDF link has not been added yet.`
    );
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#e9e9e9] via-[#f7f4fb] to-[#e9e9e9] px-4 py-10 font-sans text-slate-900 sm:px-6 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-6xl">
        {/* Modern Header */}
        <header className="mb-8 text-center">
          <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#5b21b6] uppercase shadow-2xs">
            <ShieldCheck size={14} className="text-[#f1fdf8]" />
            <span>Official Transparency Portal</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#3b0764] sm:text-4xl">
            Mandatory Public Disclosure
          </h1>
          <p className="mt-1.5 text-base font-bold text-[#6b21a8] sm:text-xl">
            J.S. International School
          </p>
        </header>

        {/* Main Card Container */}
        <div className="overflow-hidden rounded-2xl border border-purple-200/90 bg-white shadow-xl shadow-purple-950/5">
          {/* Modern Tab Strip */}
          <div
            role="tablist"
            aria-label="Mandatory Public Disclosure Sections"
            className="grid grid-cols-2 border-b border-purple-200/80 bg-[#f1fdf8] sm:grid-cols-3 lg:grid-cols-5"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative flex cursor-pointer flex-col items-center justify-center gap-2 px-3 py-4 text-center transition focus:outline-none ${
                    isActive
                      ? "bg-white font-bold text-[#4c1d95]"
                      : "font-semibold text-slate-700 hover:bg-white/60 hover:text-[#4c1d95]"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                      isActive
                        ? "bg-purple-100 text-[#f1fdf8]"
                        : "bg-white/80 text-[#5b21b6]"
                    }`}
                  >
                    <Icon size={19} strokeWidth={2.1} />
                  </span>
                  <span className="text-xs leading-snug sm:text-[13px]">
                    {tab.label}
                  </span>
                  {isActive && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#f1fdf8]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Table & Content Area */}
          <div className="p-4 sm:p-6 lg:p-7">
            {notice && (
              <div
                role="status"
                className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-950 sm:text-sm"
              >
                <span>{notice}</span>
                <button
                  type="button"
                  onClick={() => setNotice("")}
                  className="cursor-pointer rounded-md px-2 py-0.5 text-xs font-bold text-amber-800 hover:bg-amber-100"
                >
                  Close
                </button>
              </div>
            )}

            {/* TAB 1: MANDATORY DISCLOSURE */}
            {activeTab === "mandatory" && (
              <div className="overflow-x-auto rounded-xl border border-slate-200/90">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#f1fdf8] to-[#f1fdf8] text-black">
                      <th className="w-14 px-4 py-3 font-semibold">Sl</th>
                      <th className="px-4 py-3 font-semibold">Information</th>
                      <th className="px-4 py-3 text-right font-semibold">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80">
                    {MANDATORY_ROWS.map((row) => (
                      <tr
                        key={row.sl}
                        className="transition odd:bg-white even:bg-slate-50/50 hover:bg-purple-50/45"
                      >
                        <td className="px-4 py-3.5 align-middle font-medium text-slate-600">
                          {row.sl}
                        </td>
                        <td
                          className={`px-4 py-3.5 align-middle text-slate-900 ${
                            row.boldInfo ? "font-bold" : "font-semibold"
                          }`}
                        >
                          {row.information}
                        </td>
                        <td
                          className={`px-4 py-3.5 align-middle ${
                            row.alignRight ? "text-right" : "text-left"
                          } ${row.boldDetails ? "font-bold" : "font-medium"}`}
                        >
                          {row.isLink ? (
                            <a
                              href={row.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex cursor-pointer items-center gap-1 font-semibold text-sky-600 hover:text-sky-800 hover:underline"
                            >
                              <span>{row.details}</span>
                              <ExternalLink size={13} />
                            </a>
                          ) : (
                            <span className="text-slate-900">
                              {row.details}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* TAB 2: DOCUMENTS & INFORMATION */}
            {activeTab === "documents" && (
              <div className="overflow-x-auto rounded-xl border border-slate-200/90">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#f1fdf8] to-[#f1fdf8] text-black">
                      <th className="w-14 px-4 py-3 font-semibold">Sl</th>
                      <th className="px-4 py-3 font-semibold">Information</th>
                      <th className="w-36 px-4 py-3 text-right font-semibold">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80">
                    {DOCUMENT_ROWS.map((row) => (
                      <tr
                        key={row.sl}
                        className="transition odd:bg-white even:bg-slate-50/50 hover:bg-purple-50/45"
                      >
                        <td className="px-4 py-3.5 align-middle font-medium text-slate-600">
                          {row.sl}
                        </td>
                        <td
                          className={`px-4 py-3.5 align-middle text-slate-900 ${
                            row.boldInfo ? "font-bold" : "font-medium"
                          }`}
                        >
                          {row.information}
                        </td>
                        <td className="px-4 py-3.5 text-right align-middle">
                          <PdfOrYesView
                            text={row.actionText}
                            pdfUrl={row.pdfUrl}
                            onNotice={handlePendingPdfClick}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* TAB 3: RESULTS AND ACADEMICS */}
            {activeTab === "results" && (
              <div className="overflow-x-auto rounded-xl border border-slate-200/90">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#f1fdf8] to-[#f1fdf8] text-black">
                      <th className="w-14 px-4 py-3 font-semibold">Sl</th>
                      <th className="px-4 py-3 font-semibold">Information</th>
                      <th className="px-4 py-3 text-right font-semibold">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80">
                    {RESULTS_ROWS.map((row) => (
                      <tr
                        key={row.sl}
                        className="transition odd:bg-white even:bg-slate-50/50 hover:bg-purple-50/45"
                      >
                        <td className="px-4 py-3.5 align-middle font-medium text-slate-600">
                          {row.sl}
                        </td>
                        <td className="px-4 py-3.5 align-middle font-semibold text-slate-900">
                          {row.information}
                        </td>
                        <td className="px-4 py-3.5 text-right align-middle font-semibold text-slate-900">
                          {row.details === "Yes/View" || row.pdfUrl ? (
                            <PdfOrYesView
                              text={row.details}
                              pdfUrl={row.pdfUrl}
                              onNotice={handlePendingPdfClick}
                            />
                          ) : (
                            row.details
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* TAB 4: STAFF DETAILS */}
            {activeTab === "staff" && (
              <div className="overflow-x-auto rounded-xl border border-slate-200/90">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#f1fdf8] to-[#f1fdf8] text-black">
                      <th className="w-14 px-4 py-3 font-semibold">Sl</th>
                      <th className="px-4 py-3 font-semibold">Information</th>
                      <th className="px-4 py-3 text-right font-semibold">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80">
                    {STAFF_ROWS.map((row) => (
                      <tr
                        key={row.sl}
                        className="transition odd:bg-white even:bg-slate-50/50 hover:bg-purple-50/45"
                      >
                        <td className="px-4 py-3.5 align-middle font-medium text-slate-600">
                          {row.sl}
                        </td>
                        <td className="px-4 py-3.5 align-middle font-semibold text-slate-900">
                          {row.information}
                        </td>
                        <td className="px-4 py-3.5 text-right align-middle font-bold text-slate-900">
                          {row.details}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* TAB 5: SCHOOL INFRASTRUCTURE */}
            {activeTab === "infrastructure" && (
              <div className="overflow-x-auto rounded-xl border border-slate-200/90">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#f1fdf8] to-[#f1fdf8] text-white">
                      <th className="w-14 px-4 py-3 font-semibold">Sl</th>
                      <th className="px-4 py-3 font-semibold">Information</th>
                      <th className="px-4 py-3 text-right font-semibold">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80">
                    {INFRASTRUCTURE_ROWS.map((row) => (
                      <tr
                        key={row.sl}
                        className="transition odd:bg-white even:bg-slate-50/50 hover:bg-purple-50/45"
                      >
                        <td className="px-4 py-3.5 align-middle font-medium text-slate-600">
                          {row.sl}
                        </td>
                        <td className="px-4 py-3.5 align-middle font-semibold text-slate-900">
                          {row.information}
                        </td>
                        <td className="px-4 py-3.5 text-right align-middle font-semibold text-slate-900">
                          {row.pdfUrl ? (
                            <PdfOrYesView
                              text={row.details}
                              pdfUrl={row.pdfUrl}
                              onNotice={handlePendingPdfClick}
                            />
                          ) : (
                            row.details
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Footer Note */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>J.S. International School — Mandatory Public Disclosure</span>
              <span className="font-medium text-[#6b21a8]">
                Click &ldquo;Yes/View&rdquo; to inspect available PDF documents
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}