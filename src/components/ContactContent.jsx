import { useState } from "react";
import emailjs from "@emailjs/browser";
import { contact } from "../data/portfolio";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";
import SocialLinks from "./SocialLinks";

const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function ContactContent() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const { serviceId, templateId, publicKey } = contact.emailjs;
      await emailjs.send(serviceId, templateId, form, publicKey);
      setStatus("success");
      setForm(EMPTY);
    } catch (err) {
      console.error("EmailJS :", err);
      setStatus("error");
    }
  };

  return (
    <div className="contact-wrapper">
      <div className="image" />
      <div className="content">
        <h2>{contact.title}</h2>
        <p>{contact.text}</p>
        <div className="contact-link">
          <a href={`mailto:${contact.email}`}><MailIcon size={30} />{contact.email}</a>
          <a href={`tel:${contact.phoneIntl}`}><PhoneIcon size={30} />{contact.phoneDisplay}</a>
          <a href="#" onClick={(e) => e.preventDefault()}><PinIcon size={30} />{contact.location}</a>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          {status === "success" && <div className="form-status success">Votre message a bien été envoyé, merci !</div>}
          {status === "error" && <div className="form-status error">L'envoi a échoué. Réessayez ou écrivez-moi directement par e-mail.</div>}
          <div className="row">
            <input name="name" placeholder="Nom" value={form.name} onChange={onChange} required aria-label="Nom" />
            <input type="email" name="email" placeholder="E-mail" value={form.email} onChange={onChange} required aria-label="E-mail" />
          </div>
          <input name="subject" placeholder="Sujet" value={form.subject} onChange={onChange} required aria-label="Sujet" />
          <textarea name="message" placeholder="Votre message" rows={5} value={form.message} onChange={onChange} required aria-label="Message" />
          <button type="submit" className="primary-button" disabled={status === "sending"}>
            {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
          </button>
        </form>

        <div className="social-media-link"><SocialLinks /></div>
      </div>
    </div>
  );
}
