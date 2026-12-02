import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t px-4 py-6 text-center text-xs leading-relaxed text-muted-foreground">
      <nav className="mb-3 flex justify-center gap-4 text-sm" aria-label="روابط قانونية">
        <Link to="/privacy" className="hover:text-foreground">سياسة الخصوصية</Link>
        <Link to="/terms" className="hover:text-foreground">شروط الاستخدام</Link>
      </nav>
      <p>موقع معجبين غير رسمي لمتابعة ترتيب أعمال مارفل وتقدمك الشخصي فقط.</p>
      <p>لا يعرض ولا يوفّر أي أفلام أو حلقات أو روابط تحميل. كل الأسماء والبوسترات ملك أصحابها.</p>
    </footer>
  );
}
