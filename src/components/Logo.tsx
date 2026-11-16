import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/** Site wordmark; always links home. */
export function Logo({ size = "md", className }: { size?: "sm" | "md" | "lg"; className?: string }) {
  const text = { sm: "text-xl", md: "text-xl sm:text-2xl", lg: "text-3xl" }[size];
  return (
    <Link to="/" dir="ltr" aria-label="Marvel Tracker" className={cn("flex shrink-0 items-center gap-1.5 sm:gap-2", className)}>
      <span className={cn("rounded-sm bg-primary px-2 font-display leading-tight text-primary-foreground", text)}>MARVEL</span>
      <span className={cn("font-display tracking-wide", text)}>TRACKER</span>
    </Link>
  );
}
