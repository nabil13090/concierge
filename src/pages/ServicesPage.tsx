import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { serviceCards } from "../data";

export function ServicesPage() {
  return (
    <section className="section route-section">
      <div className="section-heading">
        <p>Nos services</p>
        <h2>Une execution elegante, fiable, invisible</h2>
      </div>

      <div className="service-grid service-grid-full">
        {serviceCards.map((card, index) => (
          <motion.article
            key={card.title}
            className="service-card"
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.02 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
          >
            <img src={card.image} alt={card.title} />
            <div className="service-content">
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              {card.title.includes("Gastronomie") && (
                <Link className="inline-link" to="/gastronomie">
                  Voir le service
                </Link>
              )}
              {card.title.includes("Culture") && (
                <Link className="inline-link" to="/culture">
                  Voir le service
                </Link>
              )}
              {card.title.includes("Bien-etre") && (
                <Link className="inline-link" to="/wellness">
                  Voir le service
                </Link>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <div className="timeline-grid">
        {[
          "Brief confidentiel et cartographie de vos priorites",
          "Concierge dedie avec ligne directe 24/7",
          "Orchestration complete et suivi en temps reel",
          "Debrief proactif pour elever chaque experience",
        ].map((item, i) => (
          <motion.div
            key={item}
            className="timeline-item"
            initial={{ opacity: 0, x: i % 2 ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            <p>{item}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
