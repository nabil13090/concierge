import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { CulturePage } from "./pages/CulturePage";
import { GastronomiePage } from "./pages/GastronomiePage";
import { HomePage } from "./pages/HomePage";
import { OffersPage } from "./pages/OffersPage";
import { PartnersPage } from "./pages/PartnersPage";
import { ServicesPage } from "./pages/ServicesPage";
import { WellnessPage } from "./pages/WellnessPage";

function App() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".route-anim", { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 });

      const revealElements = gsap.utils.toArray<HTMLElement>(".reveal-up");
      if (revealElements.length > 0) {
        gsap.fromTo(
          revealElements,
          { y: 56, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 }
        );
      }
    });
    return () => ctx.revert();
  }, [location.pathname]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const move = (event: MouseEvent) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="page">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, letterSpacing: "0.35em" }}
              transition={{ duration: 1.1 }}
            >
              VOTRE MAJORDOME
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={cursorRef} className="cursor-luxury" />

      <header className="topbar">
        <Link className="brand" to="/" onClick={closeMenu}>
          Votre Majordome
        </Link>
        <button className="menu-toggle" onClick={() => setMenuOpen((v) => !v)}>
          {menuOpen ? "Fermer" : "Menu"}
        </button>
        <nav>
          <Link to="/services">Services</Link>
          <Link to="/offres">Offres</Link>
          <Link to="/votre-majordome">Votre majordome</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.aside
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div whileHover={{ x: 8 }}>
              <Link to="/services" onClick={closeMenu}>
                Services
              </Link>
            </motion.div>
            <motion.div whileHover={{ x: 8 }}>
              <Link to="/offres" onClick={closeMenu}>
                Offres
              </Link>
            </motion.div>
            <motion.div whileHover={{ x: 8 }}>
              <Link to="/contact" onClick={closeMenu}>
                Contact
              </Link>
            </motion.div>
            <motion.div whileHover={{ x: 8 }}>
              <Link to="/votre-majordome" onClick={closeMenu}>
                Votre majordome
              </Link>
            </motion.div>
            <motion.div whileHover={{ x: 8 }}>
              <Link to="/nos-partenaires" onClick={closeMenu}>
                Partenaires
              </Link>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>

      <main className="route-anim">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/homepage" element={<HomePage />} />
              <Route path="/homepage.html" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services-4" element={<ServicesPage />} />
              <Route path="/services-4.html" element={<ServicesPage />} />
              <Route path="/offres" element={<OffersPage />} />
              <Route path="/nos-offres" element={<OffersPage />} />
              <Route path="/nos-offres.html" element={<OffersPage />} />
              <Route path="/votre-majordome" element={<AboutPage />} />
              <Route path="/about-8" element={<AboutPage />} />
              <Route path="/about-8.html" element={<AboutPage />} />
              <Route path="/nos-partenaires" element={<PartnersPage />} />
              <Route path="/nos-partenaires.html" element={<PartnersPage />} />
              <Route path="/gastronomie" element={<GastronomiePage />} />
              <Route path="/copie-de-voyages" element={<GastronomiePage />} />
              <Route path="/gastronomie.html" element={<GastronomiePage />} />
              <Route path="/culture" element={<CulturePage />} />
              <Route path="/copie-de-wellness" element={<CulturePage />} />
              <Route path="/culture.html" element={<CulturePage />} />
              <Route path="/wellness" element={<WellnessPage />} />
              <Route path="/copie-de-restaurants" element={<WellnessPage />} />
              <Route path="/wellness.html" element={<WellnessPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/contact.html" element={<ContactPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <a
        className="whatsapp-float"
        href="https://wa.me/33616130668"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Contacter sur WhatsApp"
      >
        WhatsApp
      </a>

      <section className="section final-cta">
        <h2>Vous n'allez pas gagner du temps. Vous allez cesser d'en perdre.</h2>
        <p>contact@votremajordome.com - +33 6 16 13 06 68</p>
        <Link className="btn btn-primary" to="/contact">
          Demander une consultation privee
        </Link>
      </section>

      <footer className="footer">
        <p>Votre Majordome - Conciergerie de luxe</p>
        <p className="footer-links">
          <Link to="/votre-majordome">Votre majordome</Link> · <Link to="/nos-partenaires">Partenaires</Link>{" "}
          · <Link to="/gastronomie">Gastronomie</Link> · <Link to="/wellness">Bien-etre</Link> ·{" "}
          <Link to="/culture">Culture</Link>
        </p>
      </footer>
    </div>
  );
}

export default App;
