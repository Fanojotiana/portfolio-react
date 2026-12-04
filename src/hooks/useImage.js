import { useEffect, useState } from "react";

// Renvoie true quand l'image a bien chargé (sinon on garde le dégradé de remplacement).
export default function useImage(url) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    setOk(false);
    if (!url) return;
    const img = new Image();
    img.onload = () => setOk(true);
    img.src = url;
    return () => { img.onload = null; };
  }, [url]);
  return ok;
}
