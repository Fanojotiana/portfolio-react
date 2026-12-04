import { useState } from "react";
import BgImage from "./BgImage";
import Modal from "./Modal";
import { ChevronIcon, EyeIcon, GithubIcon, ThumbIcon } from "./Icons";

/* Forme d'une carte :
   { title, subtitle, url, urlLabel, imageUrl, imageUrlDetail, color, note,
     tags[], description, meta: [{ label, value, href }] }                    */

const ext = { target: "_blank", rel: "noopener noreferrer" };
const Badge = ({ note }) => (note ? <span className="badgeRed">{note}</span> : null);
const Tags = ({ tags }) => (
  <div className="tech-used">{(tags || []).map((t, i) => <span key={i}>{t}</span>)}</div>
);
const isGithub = (url) => /github\.com/.test(url || "");

function Detail({ item, mobile, liked, onLike }) {
  const LinkIcon = isGithub(item.url) ? GithubIcon : EyeIcon;
  return (
    <div className={`wrapper-detail ${mobile ? "mobile" : ""}`}>
      <BgImage className="image-couverture" url={item.imageUrlDetail || item.imageUrl} color={item.color} label={item.title}>
        <Badge note={item.note} />
      </BgImage>
      <div className="content-detail">
        <h2>{item.title}</h2>
        <p>{item.description}</p>
        {(item.meta || []).map((m, i) => (
          <p key={i} className="text-secondary">
            {m.label} :{" "}
            {m.href ? <a href={m.href} {...ext}>{m.value}</a> : <span>{m.value}</span>}
          </p>
        ))}
        <Tags tags={item.tags} />
        <div className="button-group-detail">
          {item.url ? (
            <a className="primary-button" href={item.url} {...ext}>
              <LinkIcon size={26} />
              {item.urlLabel || "Visiter le site"}
            </a>
          ) : (
            <span />
          )}
          {mobile ? (
            <button className="secondary-button" onClick={onLike}>
              <ThumbIcon className={liked ? "reverse" : ""} /> {liked ? "Je n'aime pas" : "J'aime"}
            </button>
          ) : (
            <button className={`rounded-bouton ${liked ? "white" : ""}`} onClick={onLike} aria-label="J'aime">
              <ThumbIcon />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function CardFlix({ item }) {
  const [active, setActive] = useState(false);
  const [liked, setLiked] = useState(false);
  const [open, setOpen] = useState(false);
  const like = () => setLiked((v) => !v);
  return (
    <>
      <div
        className={`card-flix ${active ? "active" : ""}`}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
      >
        <BgImage className="image-only" url={item.imageUrl} color={item.color} label={item.title}>
          <Badge note={item.note} />
        </BgImage>
        <div className="content-hover">
          <BgImage className="image" url={item.imageUrl} color={item.color} label={item.title}>
            <Badge note={item.note} />
          </BgImage>
          <div className="content">
            <div className="icon-group">
              <div>
                {item.url ? (
                  <a className="rounded-bouton white" href={item.url} aria-label={item.urlLabel || "Visiter"} {...ext}>
                    <EyeIcon size={34} />
                  </a>
                ) : (
                  <button className="rounded-bouton white" onClick={() => setOpen(true)} aria-label="Voir">
                    <EyeIcon size={34} />
                  </button>
                )}
                <button className={`rounded-bouton ${liked ? "white" : ""}`} onClick={like} aria-label="J'aime">
                  <ThumbIcon />
                </button>
              </div>
              <button className="rounded-bouton" onClick={() => setOpen(true)} aria-label="Plus d'infos">
                <ChevronIcon />
              </button>
            </div>
            <h3>{item.title}</h3>
            {item.subtitle &&
              (item.url ? (
                <a href={item.url} className="link-site" {...ext}>{item.subtitle}</a>
              ) : (
                <span className="link-site" style={{ cursor: "default", textDecoration: "none" }}>{item.subtitle}</span>
              ))}
            <Tags tags={item.tags} />
          </div>
        </div>
      </div>
      <Modal open={open} onClose={() => setOpen(false)}>
        <Detail item={item} liked={liked} onLike={like} />
      </Modal>
    </>
  );
}

export function CardFlixMobile({ item }) {
  const [liked, setLiked] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="card-flix-mobil" onClick={() => setOpen(true)}>
        <BgImage className="image" url={item.imageUrl} color={item.color} label={item.title}>
          <Badge note={item.note} />
        </BgImage>
        <h3>{item.title}</h3>
      </div>
      <Modal open={open} onClose={() => setOpen(false)}>
        <Detail item={item} mobile liked={liked} onLike={() => setLiked((v) => !v)} />
      </Modal>
    </>
  );
}
