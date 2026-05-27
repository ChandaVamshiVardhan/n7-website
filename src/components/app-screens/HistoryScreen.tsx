import { StatusBar, BottomTabs } from "./AppChrome";

export function HistoryScreen() {
  return (
    <div className="flex min-h-full flex-col bg-white text-ink-900">
      <StatusBar />

      <div className="px-5 pt-5">
        <div className="flex items-center justify-between">
          <div className="text-base font-semibold">History</div>
          <div className="h-8 w-8 rounded-full bg-ink-700/5" />
        </div>

        <div className="mt-4 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-4 text-white">
          <div className="text-[10px] uppercase tracking-wider text-white/70">In &amp; Out</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight">$8,420.00</div>
          <div className="mt-3 text-[10px] text-white/70">Largest amount this month</div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="text-xs font-medium">Recent Transactions</div>
          <div className="text-[10px] text-ink-400">Sort by ▾</div>
        </div>

        <div className="mt-3 space-y-2.5">
          {[
            { name: "Dropbox Plan", note: "May 24", v: "-$10.99" },
            { name: "Spotify Subscr", note: "May 22", v: "-$9.99" },
            { name: "ATM Withdrawal", note: "May 20", v: "-$200" },
            { name: "ACE Restaurant", note: "May 19", v: "-$48.20" },
            { name: "YouTube Ads", note: "May 18", v: "+$3.20" },
            { name: "Freelance Work", note: "May 17", v: "+$900" },
          ].map((t) => (
            <div key={t.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-ink-700/5" />
                <div>
                  <div className="text-xs font-medium">{t.name}</div>
                  <div className="text-[10px] text-ink-400">{t.note}</div>
                </div>
              </div>
              <div
                className={`text-xs font-semibold ${
                  t.v.startsWith("+") ? "text-emerald-600" : "text-ink-900"
                }`}
              >
                {t.v}
              </div>
            </div>
          ))}
        </div>
        <div className="h-4" />
      </div>

      <div className="flex-1" />
      <BottomTabs active="transaction" />
    </div>
  );
}
