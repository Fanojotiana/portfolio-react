import { useEffect, useState } from "react";

// Routage par hash (#/technos, #/parcours, #/services) :
// fonctionne sur n'importe quel hébergement statique sans configuration.
const read = () => window.location.hash.replace(/^#/, "") || "/";

export default function useHashRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}
