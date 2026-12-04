import { contact, profile } from "../data/portfolio";
import { NAV } from "./nav";
import SocialLinks from "./SocialLinks";
import { useUI } from "./UIContext";

export default function Footer({ route }) {
  const { openProfil } = useUI();
  return (
    <>
      <footer className="footer">
        <div className="social-media-link"><SocialLinks /></div>
        <div className="contact-link">
          <a href={`tel:${contact.phoneIntl}`}>{contact.phoneShort}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href="#" onClick={(e) => e.preventDefault()}>{contact.country}</a>
        </div>
        <p className="copyright">Developed with ❤️ by {profile.fullName}</p>
      </footer>

      <div className="fixed-footer-mobil">
        {NAV.map((n) => {
          const Icon = n.Icon;
          return (
            <a key={n.path} href={`#${n.path}`} className={route === n.path ? "active" : ""}>
              <Icon />
              {n.mobile}
            </a>
          );
        })}
        <div onClick={openProfil}>
          <div className="avatar" />
          {profile.shortName}
        </div>
      </div>
    </>
  );
}
