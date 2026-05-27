import { StatusBar, BottomTabs } from "./AppChrome";

export function TransactionScreen() {
  const bars = [70, 30, 55, 90, 60, 40];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  return (
    <div className="flex min-h-full flex-col bg-white text-ink-900">
      <StatusBar />

      <div className="px-5 pt-5">
        <div className="text-[10px] text-ink-400">March 2025</div>
        <div className="mt-1 text-xl font-semibold tracking-tight">$8,295.00 USD</div>

        {/* Bar chart */}
        <div className="mt-5 flex h-32 items-end gap-2">
          {bars.map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={`w-full rounded-md ${
                  i === 3 ? "bg-brand-500" : "bg-ink-700/10"
                }`}
                style={{ height: `${h}%` }}
              />
              <div className="text-[9px] text-ink-400">{months[i]}</div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            { l: "This Day", v: "$453" },
            { l: "This Week", v: "$2,840" },
            { l: "This Month", v: "$8,295" },
          ].map((k) => (
            <div key={k.l} className="rounded-xl border border-black/5 p-2.5">
              <div className="text-[9px] uppercase tracking-wider text-ink-400">{k.l}</div>
              <div className="mt-1 text-xs font-semibold">{k.v}</div>
            </div>
          ))}
        </div>

        <div className="mt-5 text-xs font-medium">Recent activity</div>
        <div className="mt-3 space-y-2.5">
          {[
            { name: "To Jim", note: "Sent · Today", v: "-$59" },
            { name: "From Google", note: "Salary · 18 Jun", v: "+$831" },
            { name: "Cafe Lunar", note: "Yesterday", v: "-$22.50" },
          ].map((t) => (
            <div key={t.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-brand-500/10" />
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
      <BottomTabs active="card" />
    </div>
  );
}
