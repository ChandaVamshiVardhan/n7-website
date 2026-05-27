import { StatusBar, BottomTabs } from "./AppChrome";

export function HomeScreen() {
  return (
    <div className="flex min-h-full flex-col bg-white text-ink-900">
      <StatusBar />

      <div className="px-5 pt-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] text-ink-400">Welcome,</div>
            <div className="text-base font-semibold">Barry Vukovic.</div>
          </div>
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600" />
        </div>

        {/* Balance card */}
        <div className="relative mt-4 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-4 text-white">
          <div className="text-[10px] uppercase tracking-wider text-white/70">Balance</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight">$6,420.00</div>
          <div className="mt-4 flex items-center justify-between text-[10px]">
            <span className="opacity-80">•••• 7421</span>
            <span className="rounded bg-white/15 px-1.5 py-0.5 font-semibold tracking-wider">
              PayPal
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="text-xs font-medium">Recent Transactions</div>
          <div className="text-[10px] text-ink-400">See all ›</div>
        </div>

        <div className="mt-3 space-y-2.5">
          {[
            { name: "Dropbox Plan", note: "Subscription", v: "-$10.99" },
            { name: "Spotify Subscr", note: "Music", v: "-$9.99" },
            { name: "ATM Withdrawal", note: "Today", v: "-$200" },
            { name: "ACE Restaurant", note: "Yesterday", v: "-$48.20" },
            { name: "YouTube Ads", note: "Refund", v: "+$3.20" },
            { name: "Freelance Work", note: "Income", v: "+$900" },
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
      <BottomTabs active="home" />
    </div>
  );
}
