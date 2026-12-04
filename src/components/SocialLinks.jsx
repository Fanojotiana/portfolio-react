import { contact } from "../data/portfolio";
import { EmailIcon, GithubIcon, LinkedinIcon, FacebookIcon } from "./Icons";

export default function SocialLinks({ size = 24 }) {
  const ext = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <>
      <a href={`mailto:${contact.email}`} aria-label="E-mail" {...ext}><EmailIcon size={size} /></a>
      <a href={contact.github} aria-label="GitHub" {...ext}><GithubIcon size={size} /></a>
      <a href={contact.linkedin} aria-label="LinkedIn" {...ext}><LinkedinIcon size={size} /></a>
      <a href={contact.facebook} aria-label="Facebook" {...ext}><FacebookIcon size={size} /></a>
    </>
  );
}
