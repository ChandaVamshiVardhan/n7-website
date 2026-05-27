export function DashboardMock() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white text-ink-900 shadow-card">
      {/* Top bar */}
      <div className="flex items-center gap-2 border-b border-black/5 bg-gray-50 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-4 text-xs font-medium text-ink-500">CB7 · Weekly summary</span>
      </div>

      <div className="grid grid-cols-12 gap-0">
        {/* Sidebar */}
        <aside className="col-span-3 border-r border-black/5 bg-gray-50/60 p-4 text-xs">
          <div className="mb-4 text-[10px] font-semibold uppercase tracking-wider text-ink-400">
            CB7
          </div>
          {["Dashboard", "Accounts", "Transactions", "Cards", "Loans", "Reports"].map(
            (item, i) => (
              <div
                key={item}
                className={`mb-1 rounded-md px-2 py-1.5 ${
                  i === 0 ? "bg-brand-500 text-white" : "text-ink-700 hover:bg-black/5"
                }`}
              >
                {item}
              </div>
            ),
          )}
        </aside>

        {/* Content */}
        <div className="col-span-9 p-5">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Balance", val: "+$28,675", c: "text-emerald-600" },
              { label: "Goals", val: "$1,420", c: "text-ink-900" },
              { label: "Pending", val: "$340", c: "text-amber-600" },
            ].map((k) => (
              <div key={k.label} className="rounded-lg border border-black/5 bg-white p-3">
                <div className="text-[10px] uppercase tracking-wider text-ink-400">{k.label}</div>
                <div className={`mt-1 text-sm font-semibold ${k.c}`}>{k.val}</div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="mt-4 rounded-lg border border-black/5 p-3">
            <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-ink-400">
              Transaction history
            </div>
            <svg viewBox="0 0 320 90" className="h-20 w-full">
              <defs>
                <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#1C66FF" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#1C66FF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 70 L30 55 L60 60 L90 35 L120 45 L150 25 L180 32 L210 18 L240 28 L270 15 L300 22 L320 10 L320 90 L0 90 Z"
                fill="url(#g1)"
              />
              <path
                d="M0 70 L30 55 L60 60 L90 35 L120 45 L150 25 L180 32 L210 18 L240 28 L270 15 L300 22 L320 10"
                fill="none"
                stroke="#1C66FF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Table */}
          <div className="mt-3 rounded-lg border border-black/5">
            <div className="grid grid-cols-4 gap-2 border-b border-black/5 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-ink-400">
              <span>Account</span>
              <span>Type</span>
              <span>Status</span>
              <span className="text-right">Amount</span>
            </div>
            {[
              ["Acme Co.", "Inflow", "Cleared", "+$1,200"],
              ["Stripe", "Payout", "Pending", "+$840"],
              ["AWS", "Outflow", "Cleared", "-$320"],
            ].map((row) => (
              <div
                key={row[0]}
                className="grid grid-cols-4 gap-2 border-b border-black/5 px-3 py-2 text-[11px] last:border-b-0"
              >
                <span className="font-medium text-ink-900">{row[0]}</span>
                <span className="text-ink-500">{row[1]}</span>
                <span className="text-ink-500">{row[2]}</span>
                <span
                  className={`text-right font-medium ${
                    row[3].startsWith("+") ? "text-emerald-600" : "text-ink-900"
                  }`}
                >
                  {row[3]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
