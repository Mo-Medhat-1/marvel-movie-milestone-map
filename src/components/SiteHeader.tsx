import { Link } from "@tanstack/react-router";
import { BarChart3, Moon, Sun, LogIn, LogOut, RotateCcw, User } from "lucide-react";
import { useTracker } from "@/lib/tracker";
import { useTheme } from "@/lib/theme";
import { totals } from "@/lib/catalog";
import { ProgressBar } from "./ProgressBar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function SiteHeader() {
  const { p, user, signOut, reset } = useTracker();
  const t = totals(p);
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-30 border-b-2 border-primary bg-background/90 backdrop-blur">
      <div className="mx-auto max-w-7xl px-3 py-3 sm:px-4">
        <div className="flex items-center gap-1.5 sm:gap-3">
          <Link to="/" className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span className="rounded-sm bg-primary px-2 font-display text-xl leading-tight text-primary-foreground sm:text-2xl">MARVEL</span>
            <span className="font-display text-xl tracking-wide sm:text-2xl">TRACKER</span>
          </Link>
          <div className="flex-1" />
          <Button variant="ghost" size="icon" className="size-8" onClick={toggle} aria-label={theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن"}>{theme === "dark" ? <Sun /> : <Moon />}</Button>
          <Button asChild variant="ghost" size="sm"><Link to="/stats"><BarChart3 /> <span className="hidden sm:inline">الإحصائيات</span></Link></Button>
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="sm"><User /> <span className="hidden max-w-32 truncate sm:inline">{user.displayName || user.email}</span></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel className="text-xs text-muted-foreground">{user.email}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => confirm("مسح كل التقدم؟") && reset()}><RotateCcw /> مسح التقدم</DropdownMenuItem>
                <DropdownMenuItem onClick={signOut}><LogOut /> تسجيل خروج</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild size="sm"><Link to="/auth"><LogIn /> دخول</Link></Button>
          )}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-4">
          <ProgressBar label="خلصته" value={t.w} total={t.n} pct={t.pw} tone="red" />
          <ProgressBar label="عندي" value={t.d} total={t.n} pct={t.pd} tone="blue" />
        </div>
      </div>
    </header>
  );
}
