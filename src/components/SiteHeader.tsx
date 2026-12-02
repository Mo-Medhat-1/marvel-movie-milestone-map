import { Link } from "@tanstack/react-router";
import { BarChart3, Home, Moon, Sun, LogIn, LogOut, RotateCcw, User } from "lucide-react";
import { useTracker } from "@/lib/tracker";
import { useTheme } from "@/lib/theme";
import { totals } from "@/lib/catalog";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const navCls = "inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground";
const activeCls = { className: "bg-secondary text-foreground" };

function Pill({ label, v, n, pct, tone }: { label: string; v: number; n: number; pct: number; tone: string }) {
  return (
    <span className="hidden items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs md:inline-flex">
      <span className={`size-1.5 rounded-full ${tone}`} />
      {label} <bdi dir="ltr" className="font-bold tabular-nums">{v} / {n} · {pct}%</bdi>
    </span>
  );
}

export function SiteHeader() {
  const { p, user, signOut, reset } = useTracker();
  const t = totals(p);
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-30 h-[52px] border-b bg-background/95 backdrop-blur sm:h-14">
      <div className="mx-auto flex h-full max-w-7xl items-center gap-1 px-3 sm:gap-2 sm:px-4">
        <Logo size="sm" />
        <nav className="ms-2 flex items-center gap-0.5" aria-label="التنقل">
          <Link to="/" className={navCls} activeProps={activeCls} activeOptions={{ exact: true }} aria-label="الرئيسية"><Home className="size-4" /><span className="hidden sm:inline">الرئيسية</span></Link>
          <Link to="/stats" className={navCls} activeProps={activeCls} aria-label="الإحصائيات"><BarChart3 className="size-4" /><span className="hidden sm:inline">الإحصائيات</span></Link>
        </nav>
        <div className="flex-1" />
        <Pill label="خلصته" v={t.w} n={t.n} pct={t.pw} tone="bg-primary" />
        <Pill label="عندي" v={t.d} n={t.n} pct={t.pd} tone="bg-info" />
        <Button variant="ghost" size="icon" className="size-8" onClick={toggle} aria-label={theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن"}>{theme === "dark" ? <Sun /> : <Moon />}</Button>
        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="sm" className="h-8" aria-label="الحساب"><User /> <span className="hidden max-w-32 truncate sm:inline">{user.displayName || user.email}</span></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel className="text-xs text-muted-foreground">{user.email}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => confirm("مسح كل التقدم؟") && reset()}><RotateCcw /> مسح التقدم</DropdownMenuItem>
              <DropdownMenuItem onClick={signOut}><LogOut /> تسجيل خروج</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button asChild size="sm" className="h-8"><Link to="/auth" aria-label="دخول"><LogIn /> <span className="hidden sm:inline">دخول</span></Link></Button>
        )}
      </div>
      <div className="absolute inset-x-0 -bottom-px h-0.5 bg-transparent" aria-hidden="true">
        <div className="h-full bar-red transition-all" style={{ width: `${t.pw}%` }} />
      </div>
    </header>
  );
}
