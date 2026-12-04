import { useCallback, useEffect, useState } from "react";

const KEY = "theme";
const systemTheme = () => (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

const readSaved = () => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
};

/* Thème clair / sombre :
   - choix enregistré par le visiteur s'il existe,
   - sinon le réglage du système (et on suit ses changements). */
export default function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || readSaved() || systemTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => !readSaved() && setTheme(systemTheme());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === "light" ? "dark" : "light";
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* stockage indisponible : le choix vaut pour cette visite */
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
