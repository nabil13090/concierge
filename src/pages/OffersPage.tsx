import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { offers } from "../data";

export function OffersPage() {
  return (
    <section className="section route-section">
      <div className="section-heading">
        <p>Nos offres</p>
        <h2>Choisissez le niveau d'accompagnement qui vous ressemble</h2>
      </div>
      <div className="offers-grid">
        {offers.map((offer, index) => (
          <motion.article
            key={offer.name}
            className="offer-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <h3>{offer.name}</h3>
            <p className="offer-availability">{offer.availability}</p>
            <p>{offer.details}</p>
            <Link className="btn btn-ghost" to="/contact">
              Demander un devis
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
