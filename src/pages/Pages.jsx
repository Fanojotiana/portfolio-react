import { useRef } from "react";
import Hero from "../components/Hero";
import { CardRow, LogoRow } from "../components/Rows";
import { GithubIcon } from "../components/Icons";
import { useUI } from "../components/UIContext";
import { experiences, formations, parcours, profile, projectRows, services, technos } from "../data/portfolio";

const stripProto = (u = "") => u.replace(/^https?:\/\//, "");

/* Conversion des données vers le format des cartes */
const projectToCard = (p) => ({
  title: p.title,
  subtitle: p.company || (p.url ? stripProto(p.url).replace(/\/$/, "") : stripProto(p.github)),
  // Le site en ligne passe avant le dépôt GitHub quand les deux existent
  url: p.url || p.github,
  urlLabel: p.urlLabel || (p.url ? "Visiter le site" : "Voir sur GitHub"),
  imageUrl: p.imageUrl,
  color: p.color,
  note: p.note || p.company,
  tags: p.technologies,
  description: p.description,
  meta: [
    p.company && { label: "Entreprise", value: p.company },
    p.url && { label: "URL du site", value: stripProto(p.url).replace(/\/$/, ""), href: p.url },
    p.github && { label: "Code source", value: stripProto(p.github), href: p.github },
  ].filter(Boolean),
});

const formationToCard = (f) => ({
  title: f.title,
  imageUrl: f.imageUrl,
  subtitle: f.school,
  color: f.color,
  note: f.period,
  tags: f.tags,
  description: f.description,
  meta: [
    { label: "Établissement", value: f.school },
    { label: "Lieu", value: f.location },
    { label: "Période", value: f.period },
  ],
});

const experienceToCard = (e) => ({
  title: `${e.title} – ${e.company}`,
  imageUrl: e.imageUrl,
  subtitle: e.company,
  color: e.color,
  note: e.period,
  tags: e.tags,
  description: e.description,
  meta: [
    { label: "Entreprise", value: e.company },
    { label: "Période", value: e.period },
  ],
});

export function ProjetsPage() {
  const rows = useRef(null);
  const t = profile.heroText;
  return (
    <>
      <Hero bgClass="hero-home" title={profile.name} subtitle={profile.role} button="Projets réalisés" targetRef={rows}>
        {t.before} <span className="draw">{t.highlight}</span>
        {t.after}
      </Hero>
      <div ref={rows}>
        {projectRows.map((r) => (
          <CardRow key={r.title} title={r.title} items={r.projects.map(projectToCard)} />
        ))}
      </div>
    </>
  );
}

export function TechnosPage() {
  const rows = useRef(null);
  return (
    <>
      <Hero bgClass="hero-technos" subtitle={technos.title} button={technos.button} targetRef={rows}>
        {technos.text}
      </Hero>
      <div ref={rows}>
        {technos.rows.map((r) => (
          <LogoRow key={r.title} title={r.title} items={r.items} />
        ))}
      </div>
    </>
  );
}

export function ParcoursPage() {
  const rows = useRef(null);
  return (
    <>
      <Hero bgClass="hero-parcours" subtitle={parcours.title} button={parcours.button} targetRef={rows}>
        {parcours.text}
      </Hero>
      <div ref={rows}>
        <CardRow title="Expériences" items={experiences.map(experienceToCard)} />
        <CardRow title="Formations" items={formations.map(formationToCard)} />
      </div>
    </>
  );
}

export function ServicesPage() {
  const { openContact } = useUI();
  return (
    <section className="actualites-wrapper">
      <h1>{services.title}</h1>
      <div className="actualites-card-wrapper">
        {services.list.map((s) => (
          <div className="actualites-card" key={s.title} data-aos="fade-up">
            <div
              className="image"
              style={{ backgroundImage: `linear-gradient(135deg, ${s.color} 0%, ${s.color}99 45%, #000 100%)` }}
            >
              <span className="service-icon">{s.icon === "github" ? <GithubIcon /> : s.icon}</span>
            </div>
            <div className="content">
              <div>
                <h2>{s.title}</h2>
                <p>{s.description}</p>
              </div>
              <div className="button-group">
                <button className="primary-button" onClick={openContact}>Me contacter</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
