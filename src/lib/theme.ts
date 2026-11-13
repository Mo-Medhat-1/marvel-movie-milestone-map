import { useEffect, useState } from "react";

type Theme = "dark" | "light";
const KEY = "marvel_theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);
  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const c = document.documentElement.classList;
    c.remove("dark", "light");
    c.add(next);
    try { localStorage.setItem(KEY, next); } catch {}
    setTheme(next);
  };
  return { theme, toggle };
}
