import { ArrowDownIcon, InfoIcon } from "./Icons";
import { useUI } from "./UIContext";

/* Grande section d'en-tête. `targetRef` = élément vers lequel défile le bouton principal. */
export default function Hero({ bgClass, title, subtitle, children, button, targetRef }) {
  const { openContact } = useUI();
  // Délais d'animation en cascade : 0, 300, 600, 900 ms
  let d = -300;
  const next = () => {
    d += 300;
    return d === 0 ? undefined : String(d);
  };
  const scroll = () => {
    if (!targetRef?.current) return;
    const top = window.scrollY + targetRef.current.getBoundingClientRect().top - 180;
    window.scrollTo({ top, behavior: "smooth" });
  };
  return (
    <section className={`${bgClass} heros-section`}>
      <div className="wrapper-content">
        {title && <h1 className="font-title" data-aos="fade-up" data-aos-delay={next()}>{title}</h1>}
        <h2 data-aos="fade-up" data-aos-delay={next()}>{subtitle}</h2>
        <p data-aos="fade-up" data-aos-delay={next()}>{children}</p>
        <div data-aos="fade-up" data-aos-delay={next()} className="button-group">
          <button className="primary-button" onClick={scroll}><ArrowDownIcon />{button}</button>
          <button className="secondary-button" onClick={openContact}><InfoIcon />Contactez-moi</button>
        </div>
      </div>
    </section>
  );
}
