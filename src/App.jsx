import { useCallback, useEffect, useMemo, useState } from "react";
import AOS from "aos";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Modal from "./components/Modal";
import ContactContent from "./components/ContactContent";
import ProfilContent from "./components/ProfilContent";
import { UIContext } from "./components/UIContext";
import { NAV } from "./components/nav";
import useHashRoute from "./hooks/useHashRoute";
import { ParcoursPage, ProjetsPage, ServicesPage, TechnosPage } from "./pages/Pages";
import { profile } from "./data/portfolio";

const PAGES = {
  "/": ProjetsPage,
  "/technos": TechnosPage,
  "/parcours": ParcoursPage,
  "/services": ServicesPage,
};

export default function App() {
  const route = useHashRoute();
  const current = PAGES[route] ? route : "/";
  const Page = PAGES[current];

  const [contactOpen, setContactOpen] = useState(false);
  const [profilOpen, setProfilOpen] = useState(false);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const closeProfil = useCallback(() => setProfilOpen(false), []);
  const ui = useMemo(
    () => ({ openContact: () => setContactOpen(true), openProfil: () => setProfilOpen(true) }),
    []
  );

  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  useEffect(() => {
    const label = NAV.find((n) => n.path === current)?.label;
    document.title = current === "/" ? profile.fullName : `${label} | ${profile.fullName}`;
    AOS.refreshHard();
  }, [current]);

  return (
    <UIContext.Provider value={ui}>
      <Header route={current} />
      <main>
        <Page key={current} />
      </main>
      <Footer route={current} />

      <Modal open={contactOpen} onClose={closeContact}>
        <ContactContent />
      </Modal>
      <Modal open={profilOpen} onClose={closeProfil}>
        <ProfilContent />
      </Modal>
    </UIContext.Provider>
  );
}
