import useTheme from "../hooks/useTheme";
import { MoonIcon, SunIcon } from "./Icons";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isLight = theme === "light";
  const label = isLight ? "Passer en mode nuit" : "Passer en mode clair";
  return (
    <button className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      {isLight ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}
