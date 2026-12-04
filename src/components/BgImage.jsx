import useImage from "../hooks/useImage";

const gradient = (c = "#444") => `linear-gradient(135deg, ${c} 0%, ${c}99 45%, #000 100%)`;

/* Bloc avec image de fond ; tant que l'image n'est pas chargée (ou si elle échoue),
   affiche un dégradé de la couleur `color` avec le libellé `label`. */
export default function BgImage({ url, color, label, className, children, ...rest }) {
  const ok = useImage(url);
  return (
    <div
      className={className}
      style={{ backgroundImage: ok ? `url("${url}")` : gradient(color) }}
      {...rest}
    >
      {!ok && label ? <span className="ph">{label}</span> : null}
      {children}
    </div>
  );
}
