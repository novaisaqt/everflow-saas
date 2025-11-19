export default function BillingPage() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white mb-1">Billing & plans</h1>
        <p className="text-sm text-slate-300">
          Wire this into Stripe Customer Portal or Lemon Squeezy when you&apos;re ready to charge for the recruitment OS.
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-sm font-semibold text-white mb-2">Current plan</h2>
        <p className="text-3xl font-semibold mb-1">Beta Partner</p>
        <p className="text-sm text-slate-300 mb-4">Unlimited seats · 5 live client accounts · Priority support.</p>
        <div className="flex flex-wrap gap-3 text-xs text-slate-300">
          <span className="px-3 py-1 rounded-full border border-slate-700 bg-slate-950/60">Recruitment CV OS</span>
          <span className="px-3 py-1 rounded-full border border-slate-700 bg-slate-950/60">SMS & email automations</span>
          <span className="px-3 py-1 rounded-full border border-slate-700 bg-slate-950/60">n8n + GHL integrations</span>
        </div>
      </div>

      <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/40 p-5 text-sm text-slate-300">
        <p className="mb-2 font-semibold text-white">Hook in real billing</p>
        <p className="mb-3">
          When you&apos;re ready, connect this page to Stripe Checkout & Customer Portal. Use the tenant ID from your CRM
          to map workspaces to subscriptions.
        </p>
        <ul className="list-disc list-inside text-xs space-y-1">
          <li>Create Stripe products for each plan (Starter, Growth, Partner).</li>
          <li>Store the Stripe customer + subscription IDs alongside each client account.</li>
          <li>Show live usage (CVs parsed, pipelines, seats) pulled from your own metrics service.</li>
        </ul>
      </div>
    </div>
  );
}