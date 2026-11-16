import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { getFirebase } from "@/lib/firebase";
import { useTracker } from "@/lib/tracker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/Logo";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "تسجيل الدخول | Marvel Tracker" },
      { name: "description", content: "سجّل دخول بالإيميل أو جوجل عشان تقدمك يتحفظ على كل أجهزتك." },
      { property: "og:title", content: "تسجيل الدخول | Marvel Tracker" },
      { property: "og:description", content: "احفظ تقدمك في عالم مارفل." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

const ERR: Record<string, string> = {
  "auth/invalid-credential": "الإيميل أو الباسورد غلط",
  "auth/email-already-in-use": "الإيميل ده مسجل قبل كده",
  "auth/weak-password": "الباسورد لازم 6 حروف على الأقل",
  "auth/invalid-email": "الإيميل مش صحيح",
  "auth/popup-closed-by-user": "اتقفلت نافذة جوجل. لو ما فتحتش معاك، جرّب شبكة تانية أو سجّل بالإيميل",
  "auth/network-request-failed": "مش قادرين نوصل لجوجل من شبكتك. جرّب شبكة تانية أو سجّل بالإيميل",
  "auth/unauthorized-domain": "الدومين ده مش مضاف في إعدادات Firebase",
};
const msg = (e: unknown) => ERR[(e as { code?: string }).code ?? ""] ?? "حصل خطأ، جرّب تاني";

function AuthPage() {
  const { user } = useTracker();
  const nav = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (user) nav({ to: "/" }); }, [user, nav]);
  // Surface errors from the full-page Google fallback after it returns here.
  useEffect(() => {
    (async () => {
      const { auth } = await getFirebase();
      const a = await import("firebase/auth");
      await a.getRedirectResult(auth).catch((err) => toast.error(msg(err)));
    })();
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const { auth } = await getFirebase();
      const a = await import("firebase/auth");
      if (mode === "in") await a.signInWithEmailAndPassword(auth, email, pass);
      else await a.createUserWithEmailAndPassword(auth, email, pass);
      toast.success("أهلاً بيك!");
    } catch (err) { toast.error(msg(err)); } finally { setBusy(false); }
  }
  async function google() {
    setBusy(true);
    try {
      const { auth } = await getFirebase();
      const a = await import("firebase/auth");
      const provider = new a.GoogleAuthProvider();
      try {
        await a.signInWithPopup(auth, provider);
      } catch (err) {
        const code = (err as { code?: string }).code;
        // Popup blocked by the browser: fall back to a full-page redirect.
        if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment") await a.signInWithRedirect(auth, provider);
        else throw err;
      }
    } catch (err) { toast.error(msg(err)); } finally { setBusy(false); }
  }
  async function forgot() {
    if (!email) { toast.error("اكتب الإيميل الأول"); return; }
    try {
      const { auth } = await getFirebase();
      const a = await import("firebase/auth");
      await a.sendPasswordResetEmail(auth, email);
      toast.success("بعتنالك لينك تغيير الباسورد على الإيميل");
    } catch (err) { toast.error(msg(err)); }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-xl border bg-card p-6 glow">
        <Logo size="lg" className="mb-6 justify-center" />
        <h1 className="text-center text-xl font-bold">{mode === "in" ? "تسجيل الدخول" : "إنشاء حساب"}</h1>
        <p className="mb-5 text-center text-sm text-muted-foreground">تقدمك هيتحفظ ويتزامن على كل أجهزتك</p>

        <button onClick={google} disabled={busy} className="flex h-10 w-full items-center justify-center gap-2.5 rounded-md border border-[#747775] bg-[#FFFFFF] px-3 text-sm font-medium text-[#1F1F1F] disabled:opacity-60">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
          Continue with Google
        </button>
        <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground"><div className="h-px flex-1 bg-border" />أو<div className="h-px flex-1 bg-border" /></div>

        <form onSubmit={submit} className="space-y-3">
          <div><Label htmlFor="em">الإيميل</Label><Input id="em" type="email" dir="ltr" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div><Label htmlFor="pw">الباسورد</Label><Input id="pw" type="password" dir="ltr" required minLength={6} value={pass} onChange={(e) => setPass(e.target.value)} /></div>
          <Button type="submit" className="w-full" disabled={busy}>{mode === "in" ? "دخول" : "إنشاء الحساب"}</Button>
        </form>
        <div className="mt-4 flex justify-between text-sm">
          <button className="text-primary" onClick={() => setMode(mode === "in" ? "up" : "in")}>{mode === "in" ? "معندكش حساب؟ سجّل" : "عندك حساب؟ ادخل"}</button>
          {mode === "in" && <button className="text-muted-foreground" onClick={forgot}>نسيت الباسورد؟</button>}
        </div>
      </div>
    </div>
  );
}
