import Link from "next/link";
import { Container } from "@/components/ui/Container";

const APP_TABS = [
  { href: "/app/home", label: "Home" },
  { href: "/app/history", label: "History" },
  { href: "/app/notifications", label: "Notifications" },
  { href: "/app/profile", label: "Profile" },
  { href: "/app/transaction", label: "Transaction" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink-950">
      <header className="border-b border-white/5">
        <Container className="flex h-16 items-center justify-between">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            N<span className="text-brand-400">7</span>{" "}
            <span className="ml-2 text-xs font-normal text-white/40">App Preview</span>
          </Link>
          <Link href="/" className="text-xs text-white/60 hover:text-white">
            ← Back to site
          </Link>
        </Container>
      </header>

      <nav className="border-b border-white/5">
        <Container>
          <div className="flex gap-1 overflow-x-auto">
            {APP_TABS.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="rounded-md px-3 py-3 text-xs text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              >
                {t.label}
              </Link>
            ))}
          </div>
        </Container>
      </nav>

      <main className="py-12">{children}</main>
    </div>
  );
}
