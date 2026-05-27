import { cn } from "@/lib/cn";

export function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 text-[10px] font-semibold text-ink-900">
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <span>●●●</span>
        <span>●</span>
      </span>
    </div>
  );
}

export function BottomTabs({ active }: { active: "home" | "card" | "transaction" | "profile" }) {
  const tabs: { id: typeof active; label: string; icon: React.ReactNode }[] = [
    { id: "home", label: "Home", icon: <HomeIcon /> },
    { id: "card", label: "Card", icon: <CardIcon /> },
    { id: "transaction", label: "Transaction", icon: <TxIcon /> },
    { id: "profile", label: "Profile", icon: <UserIcon /> },
  ];

  return (
    <nav className="sticky bottom-0 flex items-center justify-around border-t border-black/5 bg-white/95 px-3 py-2.5 backdrop-blur">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          className={cn(
            "flex flex-col items-center gap-0.5 px-2 py-1 text-[10px]",
            t.id === active ? "text-brand-500" : "text-ink-400",
          )}
        >
          {t.icon}
          <span className="mt-0.5">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}

function HomeIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 9.5L12 3l9 6.5V21H3z" strokeLinejoin="round" />
    </svg>
  );
}
function CardIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 10h18" />
    </svg>
  );
}
function TxIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 7l4-4 4 4M7 3v14M21 17l-4 4-4-4M17 21V7" strokeLinecap="round" />
    </svg>
  );
}
function UserIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4 5-6 8-6s7 2 8 6" />
    </svg>
  );
}
