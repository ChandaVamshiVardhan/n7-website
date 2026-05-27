import { cn } from "@/lib/cn";

export function IconBadge({
  children,
  className,
  size = "md",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center justify-center rounded-xl border border-brand-500/40 bg-brand-500/10 text-brand-300",
        size === "md" ? "h-12 w-12" : "h-9 w-9",
        "before:absolute before:inset-0 before:rounded-xl before:bg-brand-500/30 before:blur-md",
        className,
      )}
    >
      <span className="relative">{children}</span>
    </span>
  );
}
