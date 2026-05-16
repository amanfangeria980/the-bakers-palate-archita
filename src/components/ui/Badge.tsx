import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  color = "default",
}: {
  children: React.ReactNode;
  className?: string;
  color?: "default" | "blush" | "butter" | "pistachio" | "cocoa";
}) {
  const colors = {
    default: "bg-cream-200 text-cocoa-700 border-cocoa-700/10",
    blush: "bg-blush-200 text-cocoa-700 border-blush-300/40",
    butter: "bg-butter-200 text-cocoa-700 border-butter-300/40",
    pistachio: "bg-pistachio-200 text-cocoa-700 border-pistachio-300/40",
    cocoa: "bg-cocoa-700 text-cream-100 border-cocoa-700",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide uppercase",
        colors[color],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-cocoa-600",
        className,
      )}
    >
      <span className="h-px w-6 bg-cocoa-700/40" />
      {children}
    </div>
  );
}
