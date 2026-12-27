import { cn } from "@/lib/utils";

function Badge({ className, variant = "default", ...props }) {
  const variants = {
    default: "border-transparent bg-orange/20 text-ink",
    outline: "border-ink/15 bg-white/70 text-muted",
    dark: "border-transparent bg-ink/8 text-ink",
  };

  return (
    <span
      className={cn("inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide", variants[variant], className)}
      {...props}
    />
  );
}

export { Badge };
