// Firebase web config is public by design; access is protected by Firestore rules.
export const firebaseConfig = {
  apiKey: "AIzaSyAunLuR-LATw2j-5H5FvCwdeCh9SEu1pV8",
  authDomain: "marvel-watch-tracker-907da.firebaseapp.com",
  projectId: "marvel-watch-tracker-907da",
  storageBucket: "marvel-watch-tracker-907da.firebasestorage.app",
  messagingSenderId: "90748503158",
  appId: "1:90748503158:web:2b882fde25ac118d938b57",
};

let cache: Promise<{ auth: import("firebase/auth").Auth; db: import("firebase/firestore").Firestore }> | null = null;

/** Browser-only: lazily loads the SDK so SSR never touches it. */
export function getFirebase() {
  if (!cache) {
    cache = (async () => {
      const { initializeApp, getApps } = await import("firebase/app");
      const { getAuth } = await import("firebase/auth");
      const { getFirestore } = await import("firebase/firestore");
      const app = getApps()[0] ?? initializeApp(firebaseConfig);
      return { auth: getAuth(app), db: getFirestore(app) };
    })();
  }
  return cache;
}
