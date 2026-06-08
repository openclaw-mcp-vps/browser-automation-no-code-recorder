export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase">
          Chrome Extension + Web Dashboard
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Record Browser Actions.<br />
          <span className="text-[#58a6ff]">Generate Automation Scripts.</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          RecordFlow captures every click, input, and navigation in your browser and instantly converts them into production-ready Playwright or Selenium test scripts — no coding required.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Recording — $35/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. Instant access after payment.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">⏺</div>
            <h3 className="font-semibold text-white mb-1">One-Click Recording</h3>
            <p className="text-sm text-[#8b949e]">Install the Chrome extension and hit record. Every interaction is captured automatically.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">⚙️</div>
            <h3 className="font-semibold text-white mb-1">Smart Code Generation</h3>
            <p className="text-sm text-[#8b949e]">Export clean Playwright or Selenium scripts with proper selectors and assertions.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">📋</div>
            <h3 className="font-semibold text-white mb-1">Script Dashboard</h3>
            <p className="text-sm text-[#8b949e]">Manage, edit, and version all your recorded scripts from a central web dashboard.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] font-semibold uppercase tracking-wide mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$35</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Chrome extension with unlimited recordings</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Playwright &amp; Selenium code export</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Web dashboard for script management</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> CI/CD integration snippets</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Priority email support</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-5">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Do I need to know how to code?</h3>
            <p className="text-sm text-[#8b949e]">No. RecordFlow is designed for QA engineers who want to automate without writing scripts from scratch. Just record your actions and download ready-to-run code.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which automation frameworks are supported?</h3>
            <p className="text-sm text-[#8b949e]">RecordFlow generates scripts for both Playwright (JavaScript/TypeScript) and Selenium (Python/Java). More frameworks are on the roadmap.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} RecordFlow. All rights reserved.
      </footer>
    </main>
  );
}
