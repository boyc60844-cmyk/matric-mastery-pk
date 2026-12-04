import Link from "next/link";

const subjects = [
  { name: "English", desc: "Model papers, paper pattern & practice from official PECTAA sources." },
  { name: "Urdu", desc: "Model papers, paper pattern & practice from official PECTAA sources." },
  { name: "Mathematics", desc: "Model papers, paper pattern & practice from official PECTAA sources." },
  { name: "General Science", desc: "Model papers, paper pattern & practice from official PECTAA sources." },
];

const updates = [
  {
    title: "Reported: Four-subject framework + E-sheets & on-screen marking",
    date: "7-11 Nov 2026",
    label: "Reported",
    source: "https://propakistani.pk/2026/11/07/punjab-announces-four-subject-exam-for-class-8/",
    sourceName: "ProPakistani",
    text: "Reporting describes continuation of a four-subject Grade 8 exam alongside e-sheets and on-screen marking. Detailed official operational instructions remain pending. E-sheets do NOT automatically mean students take exams on computers.",
  },
  {
    title: "2027 Date Sheet — Awaiting Official Announcement",
    date: "Status as of 23 Nov 2026",
    label: "Pending",
    source: "https://pectaa.edu.pk/assessment-and-examination/",
    sourceName: "PECTAA - Assessment & Examination",
    text: "No official 2027 Grade 8 date sheet has been verified as released. February and March estimates in reporting are conflicting and unconfirmed. Do not treat them as the official schedule.",
  },
  {
    title: "Registration 2026-27 — Historical / Closed Window",
    date: "Reported 1 June 2026",
    label: "Previous-cycle reference",
    source: "https://propakistani.pk/2026/06/01/punjab-begins-grade-8-registration-for-annual-exams-2026-27/",
    sourceName: "ProPakistani",
    text: "Registration was school-managed via PECTAA Item Bank System (IBS) using institutional credentials. The previously reported window is over. Not open / upcoming. Verify your details through your school.",
  },
];

export default function Class8Page() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      {/* Header */}
      <div className="rounded-2xl bg-slate-900 p-6 text-white md:p-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Matric Mastery • Punjab</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight md:text-5xl">Class 8 — PECTAA Annual Examination 2027</h1>
        <p className="mt-3 max-w-3xl text-slate-300">Punjab Grade 8 • Session 2026-27 • Punjab Education, Curriculum, Training & Assessment Authority (PECTAA)</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs">Official: PECTAA</span>
          <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs">Date Sheet: Pending</span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs">Registration: School-managed / Closed Window</span>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="https://pectaa.edu.pk/" target="_blank" className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white">Visit PECTAA Official Site ↗</Link>
          <Link href="https://pectaa.edu.pk/model-papers/" target="_blank" className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900">Official Model Papers ↗</Link>
        </div>
      </div>

      {/* Overview */}
      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border p-5">
          <h2 className="text-xl font-bold">Exam Overview</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li><b>Authority:</b> PECTAA <span className="ml-1 rounded bg-emerald-100 px-2 py-0.5 text-xs">Official</span></li>
            <li><b>Grade:</b> Class 8 / Grade 8 Punjab</li>
            <li><b>Session:</b> 2026-27 • Annual Examination 2027</li>
            <li><b>Framework:</b> Four-subject framework <span className="ml-1 rounded bg-amber-100 px-2 py-0.5 text-xs">Reported continuation</span></li>
            <li><b>E-sheets:</b> Reported introduction + on-screen marking <span className="ml-1 rounded bg-amber-100 px-2 py-0.5 text-xs">Reported</span></li>
            <li><b>Date Sheet 2027:</b> Awaiting Official Announcement <span className="ml-1 rounded bg-red-100 px-2 py-0.5 text-xs">Pending</span></li>
          </ul>
        </div>
        <div className="rounded-2xl border p-5">
          <h2 className="text-xl font-bold">Eligibility Notice</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">Participation and registration requirements should be confirmed with your school and the latest PECTAA notification. Previous reporting described government-school participation and private-school exemption, but current 2027 eligibility details should be verified before making a definitive claim.</p>
          <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">Do not assume eligibility for every school category. Always confirm with your school.</p>
        </div>
      </section>

      {/* Subjects */}
      <h2 className="mt-10 text-2xl font-bold">Four Subject Resources</h2>
      <p className="mt-1 text-sm text-slate-600">Established previous-cycle subject list + reported continuation. Verify final 2027 subject-specific notification when officially issued.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {subjects.map((s) => (
          <div key={s.name} className="rounded-2xl border p-5">
            <h3 className="text-lg font-bold">{s.name}</h3>
            <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
            <Link href="https://pectaa.edu.pk/model-papers/" target="_blank" className="mt-4 block text-sm font-semibold text-emerald-600">Official Model Papers ↗</Link>
            <Link href="https://pectaa.edu.pk/curriculum-compliance/" target="_blank" className="mt-2 block text-sm font-semibold text-slate-700">Curriculum & Syllabus ↗</Link>
            <p className="mt-3 rounded bg-slate-50 p-2 text-xs text-slate-500">Previous papers: Use only verified official papers. Historical papers are practice only.</p>
          </div>
        ))}
      </div>

      {/* Pattern + Registration */}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border p-5">
          <h2 className="text-xl font-bold">Exam Pattern & Marking</h2>
          <p className="mt-1 text-xs font-semibold text-amber-600">Previous Model-Paper Pattern — 2026 Reference • NOT confirmed for 2027</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-slate-50 p-3"><p className="text-2xl font-bold">40</p><p className="text-xs">Objective</p></div>
            <div className="rounded-xl bg-slate-50 p-3"><p className="text-2xl font-bold">60</p><p className="text-xs">Written</p></div>
            <div className="rounded-xl bg-emerald-50 p-3"><p className="text-2xl font-bold">100</p><p className="text-xs">Total</p></div>
          </div>
          <p className="mt-3 text-sm text-slate-600">Final 2027 marks distribution, pattern and timings must be checked against latest official instructions.</p>
        </div>
        <div className="rounded-2xl border p-5">
          <h2 className="text-xl font-bold">Registration & Roll Number Slips</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
            <li>Schools handled IBS registration — not a direct student portal.</li>
            <li>Verify your details through your school.</li>
            <li>Keep school communications & registration details safe.</li>
            <li>Roll number slips & centre info await relevant official releases.</li>
          </ul>
          <Link href="https://pectaa.edu.pk/item-bank-system/" target="_blank" className="mt-3 block text-sm font-semibold text-emerald-600">PECTAA Item Bank System (IBS) ↗</Link>
        </div>
      </div>

      {/* Centres */}
      <div className="mt-8 rounded-2xl border p-5">
        <h2 className="text-xl font-bold">Examination Centres</h2>
        <p className="mt-1 text-xs font-semibold text-amber-600">Previous Examination Centre Policy — Reference • NOT confirmed 2027 centre instructions</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>Centre allocation through school / authority arrangements.</li>
          <li>Separate male and female centre arrangements (previous reporting).</li>
          <li>Schools mapped to examination centres.</li>
          <li>Reported distance limit: 8 km between school and assigned centre.</li>
          <li>Reported centre capacity: 60–300 candidates.</li>
        </ul>
        <Link href="https://propakistani.pk/2026/01/07/pectaa-sets-rules-for-grade-8-examination-centers/" target="_blank" className="mt-3 block text-sm font-semibold text-emerald-600">Source: Previous Centre Rules ↗</Link>
      </div>

      {/* Updates */}
      <h2 className="mt-10 text-2xl font-bold">Latest Class 8 Updates</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {updates.map((u) => (
          <article key={u.title} className="rounded-2xl border p-5">
            <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold">{u.label}</span>
            <h3 className="mt-2 font-bold leading-snug">{u.title}</h3>
            <p className="mt-1 text-xs text-slate-500">{u.date}</p>
            <p className="mt-2 text-sm text-slate-600">{u.text}</p>
            <Link href={u.source} target="_blank" className="mt-3 block text-sm font-semibold text-emerald-600">Source: {u.sourceName} ↗</Link>
          </article>
        ))}
      </div>

      {/* Sources */}
      <div className="mt-10 rounded-2xl bg-slate-50 p-5">
        <h2 className="font-bold">Official Sources</h2>
        <ul className="mt-2 space-y-1 text-sm">
          <li><Link className="text-emerald-700 underline" href="https://pectaa.edu.pk/">PECTAA Official Website</Link></li>
          <li><Link className="text-emerald-700 underline" href="https://pectaa.edu.pk/assessment-and-examination/">PECTAA Assessment & Examination</Link></li>
          <li><Link className="text-emerald-700 underline" href="https://pectaa.edu.pk/model-papers/">PECTAA Model Papers</Link></li>
          <li><Link className="text-emerald-700 underline" href="https://pectaa.edu.pk/curriculum-compliance/">PECTAA Curriculum & Compliance</Link></li>
          <li><Link className="text-emerald-700 underline" href="https://gmc.com.pk/tech-news/punjab-grade-8-exams-e-sheets-online-marking">GMC — E-Sheets & Online Marking</Link></li>
        </ul>
        <p className="mt-3 text-xs text-slate-500">Official sources take priority. Third-party sites are not official PECTAA sources.</p>
      </div>
    </main>
  );
}
