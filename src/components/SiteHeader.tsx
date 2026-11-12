import { Link } from "@tanstack/react-router";
import { BarChart3, LogIn, LogOut, RotateCcw, User } from "lucide-react";
import { useTracker } from "@/lib/tracker";
import { totals } from "@/lib/catalog";
import { ProgressBar } from "./ProgressBar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function SiteHeader() {
  const { p, user, signOut, reset } = useTracker();
  const t = totals(p);
  return (
    <header className="sticky top-0 z-30 border-b-2 border-primary bg-background/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="rounded-sm bg-primary px-2 font-display text-2xl leading-tight text-primary-foreground">MARVEL</span>
            <span className="font-display text-2xl tracking-wide">TRACKER</span>
          </Link>
          <div className="flex-1" />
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
        <div className="mt-3 grid grid-cols-2 gap-4">
          <ProgressBar label="تمت المشاهدة" value={t.w} total={t.n} pct={t.pw} tone="red" />
          <ProgressBar label="تم التحميل" value={t.d} total={t.n} pct={t.pd} tone="blue" />
        </div>
      </div>
    </header>
  );
}
