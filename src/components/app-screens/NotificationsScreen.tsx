import { StatusBar, BottomTabs } from "./AppChrome";

export function NotificationsScreen() {
  return (
    <div className="flex min-h-full flex-col bg-white text-ink-900">
      <StatusBar />

      <div className="px-5 pt-5">
        <div className="text-base font-semibold">Notifications</div>

        <div className="mt-5 text-[10px] uppercase tracking-wider text-ink-400">Today</div>
        <div className="mt-3 space-y-3">
          {[
            { t: "Transferred money to William", s: "$120 sent · 2:34 PM" },
            { t: "Received money from Olivia", s: "$80 received · 12:11 PM" },
            { t: "Received money from Liam", s: "$200 received · 9:48 AM" },
          ].map((n) => (
            <NotificationRow key={n.t} title={n.t} sub={n.s} />
          ))}
        </div>

        <div className="mt-5 text-[10px] uppercase tracking-wider text-ink-400">Yesterday</div>
        <div className="mt-3 space-y-3">
          {[
            { t: "Withdraw money from ATM", s: "$200 withdrawn · 8:32 PM" },
            { t: "Received cashback in interest", s: "$3.20 credited · 6:00 PM" },
            { t: "Transferred money to James", s: "$48.20 sent · 2:14 PM" },
          ].map((n) => (
            <NotificationRow key={n.t} title={n.t} sub={n.s} />
          ))}
        </div>
        <div className="h-4" />
      </div>

      <div className="flex-1" />
      <BottomTabs active="home" />
    </div>
  );
}

function NotificationRow({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 h-8 w-8 flex-none rounded-full bg-brand-500/10" />
      <div>
        <div className="text-xs font-medium leading-snug">{title}</div>
        <div className="text-[10px] text-ink-400">{sub}</div>
      </div>
    </div>
  );
}
