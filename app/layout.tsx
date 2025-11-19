import "./globals.css";

export const metadata = {
  title: "Everflow AI Recruitment SaaS",
  description: "Recruitment automation & CV intelligence dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50 min-h-screen">
        <div className="min-h-screen flex flex-col">
          <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center text-xs font-bold">
                  EA
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-sm tracking-tight">Everflow AI</span>
                  <span className="text-[11px] text-slate-400 -mt-0.5">Recruitment OS</span>
                </div>
              </div>
              <nav className="flex items-center gap-4 text-xs text-slate-300">
                <a href="/" className="hover:text-white transition">Home</a>
                <a href="/dashboard" className="hover:text-white transition">Dashboard</a>
                <a href="/account/billing" className="hover:text-white transition">Billing</a>
              </nav>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t border-slate-900 text-[11px] text-slate-500 py-3 text-center">
            Everflow AI · Recruitment SaaS · {new Date().getFullYear()}
          </footer>
        </div>
      </body>
    </html>
  );
}