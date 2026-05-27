import Link from "next/link";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { HomeScreen } from "@/components/app-screens/HomeScreen";
import { HistoryScreen } from "@/components/app-screens/HistoryScreen";
import { NotificationsScreen } from "@/components/app-screens/NotificationsScreen";
import { ProfileScreen } from "@/components/app-screens/ProfileScreen";
import { TransactionScreen } from "@/components/app-screens/TransactionScreen";

const screens = [
  { href: "/app/home", label: "Home", Component: HomeScreen },
  { href: "/app/history", label: "History", Component: HistoryScreen },
  { href: "/app/notifications", label: "Notifications", Component: NotificationsScreen },
  { href: "/app/profile", label: "Profile", Component: ProfileScreen },
  { href: "/app/transaction", label: "Transaction", Component: TransactionScreen },
];

export default function Page() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 sm:grid-cols-2 lg:grid-cols-3">
      {screens.map(({ href, label, Component }) => (
        <Link key={href} href={href} className="group flex flex-col items-center gap-3">
          <PhoneFrame className="transition-transform duration-300 group-hover:-translate-y-1">
            <Component />
          </PhoneFrame>
          <span className="text-xs uppercase tracking-[0.18em] text-white/55 group-hover:text-white">
            {label}
          </span>
        </Link>
      ))}
    </div>
  );
}
