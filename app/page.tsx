import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex items-center justify-center py-16 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/40 bg-blue-500/10 text-[11px] text-blue-200 mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live beta · Recruitment OS for agencies
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white mb-4">
          Turn messy CV inboxes into a <span className="text-blue-300">scored, searchable pipeline</span>.
        </h1>
        <p className="text-sm md:text-base text-slate-300 mb-8">
          Everflow AI connects GoHighLevel, n8n and your recruitment data into one place — automated CV parsing,
          scoring and outreach from a single dashboard.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <Link
            href="/login"
            className="px-5 py-2.5 rounded-md bg-blue-500 text-sm font-medium text-white hover:bg-blue-400 transition shadow-sm shadow-blue-500/30"
          >
            Login to dashboard
          </Link>
          <Link
            href="/register"
            className="px-5 py-2.5 rounded-md border border-slate-700 text-sm font-medium text-slate-100 hover:border-slate-500 transition"
          >
            Request access
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left text-xs text-slate-300">
          <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4">
            <p className="font-medium text-slate-100 mb-1">Automated CV intake</p>
            <p>Parse CVs from forms, email and job boards straight into a single view.</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4">
            <p className="font-medium text-slate-100 mb-1">Scoring & shortlists</p>
            <p>Multi-role scoring so your team actually agrees on who to move forward.</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4">
            <p className="font-medium text-slate-100 mb-1">Warm & hot outreach</p>
            <p>Trigger SMS, email and Slack alerts instantly from pipeline changes.</p>
          </div>
        </div>
      </div>
    </div>
  );
}