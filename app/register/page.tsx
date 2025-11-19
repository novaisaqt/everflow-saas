export default function RegisterPage() {
  return (
    <div className="flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <h1 className="text-lg font-semibold mb-2 text-white">Request access</h1>
        <p className="text-sm text-slate-300 mb-4">
          This is a demo SaaS shell. In production, this form would create a new tenant, stripe subscription and
          send onboarding emails. For now, just log in with the owner credentials.
        </p>
        <ul className="text-xs text-slate-300 space-y-2 mb-4">
          <li>• Multi-tenant ready app structure</li>
          <li>• Protected dashboard route</li>
          <li>• Simple auth with cookie-based session</li>
          <li>• Plug in Stripe + your CRM when ready</li>
        </ul>
        <p className="text-xs text-slate-400">
          Go back to <a href="/login" className="text-blue-300 hover:underline">login</a>.
        </p>
      </div>
    </div>
  );
}