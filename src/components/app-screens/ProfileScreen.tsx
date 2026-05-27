import { StatusBar, BottomTabs } from "./AppChrome";

export function ProfileScreen() {
  const items: { label: string; sub?: string }[] = [
    { label: "Profile setting" },
    { label: "Setting" },
    { label: "Support" },
    { label: "Sign out" },
  ];

  return (
    <div className="flex min-h-full flex-col bg-white text-ink-900">
      <StatusBar />

      <div className="px-5 pt-6">
        <div className="flex flex-col items-center text-center">
          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-brand-400 to-brand-600" />
          <div className="mt-3 text-sm font-semibold">Toni Kross</div>
          <div className="text-[10px] text-ink-400">tonikross@gmail.com</div>
        </div>

        <div className="mt-6 divide-y divide-black/5 rounded-2xl border border-black/5">
          {items.map((i) => (
            <div key={i.label} className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="h-7 w-7 rounded-full bg-brand-500/10" />
                <div className="text-xs font-medium">{i.label}</div>
              </div>
              <span className="text-ink-300">›</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1" />
      <BottomTabs active="profile" />
    </div>
  );
}
