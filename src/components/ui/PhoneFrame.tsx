import { cn } from "@/lib/cn";

export function PhoneFrame({
  children,
  className,
  notch = true,
}: {
  children: React.ReactNode;
  className?: string;
  notch?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto h-[640px] w-[300px] overflow-hidden rounded-[44px] border border-white/15 bg-ink-900 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6),0_0_0_8px_rgba(255,255,255,0.04)_inset]",
        className,
      )}
    >
      {notch && (
        <div className="absolute left-1/2 top-2 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-black" />
      )}
      <div className="no-scrollbar absolute inset-0 overflow-y-auto">{children}</div>
    </div>
  );
}
