import { useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolio";
import { NAV } from "./nav";
import SocialLinks from "./SocialLinks";
import ThemeToggle from "./ThemeToggle";
import { useUI } from "./UIContext";

export default function Header({ route }) {
  const { openProfil } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y === 0) setScrolled(false);
      else if (y > last.current && y > 80) setScrolled(true);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <nav>
        <div className="left-content">
          <a href="#/" className="logo"><span className="logo-text">{profile.logoText}</span></a>
          <ul>
            {NAV.map((n) => (
              <li key={n.path}>
                <a className={route === n.path ? "active" : ""} href={`#${n.path}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="right-content">
          <div className="social-media-link">
            <SocialLinks />
            <ThemeToggle />
            <div className="avatar" role="button" aria-label="Mon profil" onClick={openProfil} />
          </div>
        </div>
      </nav>
    </header>
  );
}
