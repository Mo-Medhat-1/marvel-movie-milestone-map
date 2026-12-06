import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { User } from "firebase/auth";
import { ALL, STORY_ORDER, freshProgress, keysOf, type Item, type Progress } from "./catalog";
import { getFirebase } from "./firebase";

const LOCAL = "marvel_tracker_v1";
const USER_KEY = "marvel_tracker_user_";

type Ctx = {
  ready: boolean;
  user: User | null;
  p: Progress;
  posters: Record<string, string>;
  setKey: (t: "d" | "w" | "r", k: string, on: boolean) => void;
  setAll: (it: Item, t: "d" | "w", on: boolean) => void;
  markUpTo: (id: number) => void;
  adjustEps: (it: Item, delta: number) => void;
  setRating: (it: Item, stars: number) => void;
  setNote: (it: Item, note: string) => void;
  reset: () => void;
  signOut: () => Promise<void>;
};
const TrackerCtx = createContext<Ctx | null>(null);

function readLocal(key: string): Progress | null {
  try {
    const x = JSON.parse(localStorage.getItem(key) || "null");
    if (!x) return null;
    return { d: x.d || {}, w: x.w || {}, r: x.r || {}, n: x.n || {}, s: x.s || {}, m: x.m || {} };
  } catch {
    return null;
  }
}

export function TrackerProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [p, setP] = useState<Progress>(freshProgress);
  const [posters, setPosters] = useState<Record<string, string>>({});
  const uidRef = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setP(readLocal(LOCAL) ?? freshProgress());
    // Offline support: only on the real site, never inside the editor preview frame.
    const inFrame = window.self !== window.top;
    const preview = /id-preview--|lovableproject\.com|localhost/.test(location.hostname);
    if ("serviceWorker" in navigator && !inFrame && !preview) navigator.serviceWorker.register("/sw.js").catch(() => {});
    let unsub = () => {};
    (async () => {
      const { auth, db } = await getFirebase();
      const { onAuthStateChanged } = await import("firebase/auth");
      const { doc, getDoc, setDoc, serverTimestamp } = await import("firebase/firestore");
      getDoc(doc(db, "catalog", "posters"))
        .then((s) => s.exists() && setPosters(s.data()["items"] || {}))
        .catch(() => {});
      unsub = onAuthStateChanged(auth, async (u) => {
        setUser(u);
        uidRef.current = u?.uid ?? null;
        if (u) {
          try {
            const snap = await getDoc(doc(db, "users", u.uid));
            const cloud = snap.exists() ? (snap.data()["progress"] as Progress | undefined) : undefined;
            if (cloud) {
              setP({ d: cloud.d || {}, w: cloud.w || {}, r: cloud.r || {}, n: cloud.n || {}, s: cloud.s || {}, m: cloud.m || {} });
            } else {
              // First sign-in: carry the guest progress into the account.
              const guest = readLocal(LOCAL) ?? freshProgress();
              setP(guest);
              await setDoc(doc(db, "users", u.uid), { progress: guest, updatedAt: serverTimestamp() }, { merge: true });
            }
          } catch {
            setP(readLocal(USER_KEY + u.uid) ?? freshProgress());
          }
        } else {
          setP(readLocal(LOCAL) ?? freshProgress());
        }
        setReady(true);
      });
    })();
    return () => unsub();
  }, []);

  const persist = useCallback((next: Progress) => {
    const uid = uidRef.current;
    try {
      localStorage.setItem(uid ? USER_KEY + uid : LOCAL, JSON.stringify(next));
    } catch {}
    if (!uid) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      const { db } = await getFirebase();
      const { doc, setDoc, serverTimestamp } = await import("firebase/firestore");
      setDoc(doc(db, "users", uid), { progress: next, updatedAt: serverTimestamp() }, { merge: true }).catch(() => {});
    }, 500);
  }, []);

  const update = useCallback(
    (fn: (q: Progress) => void) =>
      setP((prev) => {
        const q: Progress = { d: { ...prev.d }, w: { ...prev.w }, r: { ...prev.r }, n: { ...prev.n }, s: { ...prev.s }, m: { ...prev.m } };
        fn(q);
        persist(q);
        return q;
      }),
    [persist],
  );

  const toggle = (q: Progress, t: "d" | "w" | "r", k: string, on: boolean) => {
    if (on) q[t][k] = 1;
    else delete q[t][k];
    if (t === "w" && on) q.d[k] = 1;
  };

  const value: Ctx = {
    ready, user, p, posters,
    setKey: (t, k, on) => update((q) => toggle(q, t, k, on)),
    setAll: (it, t, on) => update((q) => keysOf(q, it).forEach((k) => toggle(q, t, k, on))),
    markUpTo: (id) => update((q) => { const end = STORY_ORDER.findIndex((it) => it.id === id); if (end >= 0) STORY_ORDER.slice(0, end + 1).forEach((it) => keysOf(q, it).forEach((k) => { q.d[k] = 1; q.w[k] = 1; })); }),
    adjustEps: (it, delta) => update((q) => { q.n[it.id] = Math.max(1, (q.n[it.id] ?? it.e) + delta); }),
    setRating: (it, stars) => update((q) => { q.s ??= {}; const value = Math.max(0, Math.min(5, Math.round(stars))); if (value) q.s[it.id] = value; else delete q.s[it.id]; }),
    setNote: (it, note) => update((q) => { q.m ??= {}; if (note) q.m[it.id] = note; else delete q.m[it.id]; }),
    reset: () => update((q) => { q.d = {}; q.w = {}; q.r = {}; q.n = {}; q.s = {}; q.m = {}; }),
    signOut: async () => {
      const { auth } = await getFirebase();
      const { signOut } = await import("firebase/auth");
      await signOut(auth);
    },
  };
  return <TrackerCtx.Provider value={value}>{children}</TrackerCtx.Provider>;
}

export function useTracker() {
  const c = useContext(TrackerCtx);
  if (!c) throw new Error("useTracker outside provider");
  return c;
}
