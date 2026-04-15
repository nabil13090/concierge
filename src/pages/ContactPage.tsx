import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";

export function ContactPage() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section className="section route-section contact-page">
      <div className="section-heading">
        <p>Contact prive</p>
        <h2>Parlons de votre prochain instant d'exception</h2>
      </div>
      <div className="contact-layout">
        <motion.form
          className="contact-form"
          initial={{ opacity: 0, x: -26 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          onSubmit={onSubmit}
        >
          <label>
            Nom complet
            <input required type="text" placeholder="Votre nom" />
          </label>
          <label>
            Email
            <input required type="email" placeholder="vous@exemple.com" />
          </label>
          <label>
            Telephone
            <input required type="tel" placeholder="+33 ..." />
          </label>
          <label>
            Votre besoin
            <textarea required placeholder="Dites-nous ce que vous souhaitez organiser..." rows={5} />
          </label>
          <button className="btn btn-primary" type="submit">
            Envoyer ma demande
          </button>
          {sent && <p className="form-success">Merci, votre demande a bien ete envoyee.</p>}
        </motion.form>

        <motion.aside
          className="contact-card"
          initial={{ opacity: 0, x: 26 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3>Contact direct</h3>
          <p>contact@votremajordome.com</p>
          <p>+33 6 16 13 06 68</p>
          <p>Disponible 24/7 pour demandes urgentes.</p>
          <a className="btn btn-ghost" href="mailto:contact@votremajordome.com">
            Email direct
          </a>
        </motion.aside>
      </div>
    </section>
  );
}
