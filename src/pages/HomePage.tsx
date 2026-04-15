import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { serviceCards, stats } from "../data";

export function HomePage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const ySmooth = useSpring(y, { stiffness: 90, damping: 24, mass: 0.5 });

  return (
    <>
      <section className="hero" ref={heroRef}>
        <motion.div className="hero-bg-image" style={{ y: ySmooth }} />
        <div className="overlay-grid" />
        <div className="orb orb-left" />
        <div className="orb orb-right" />

        <div className="hero-content">
          <p className="kicker reveal-up">Conciergerie privee - Paris & International</p>
          <h1 className="reveal-up">
            L'Art de Vivre
            <span> A Votre Service</span>
          </h1>
          <p className="subtitle reveal-up">
            Votre majordome personnel. Une presence discrete et bienveillante qui anticipe, organise
            et sublime chaque instant de votre quotidien.
          </p>
          <div className="cta-group reveal-up">
            <Link className="btn btn-primary" to="/contact">
              Prendre contact
            </Link>
            <Link className="btn btn-ghost" to="/services">
              Decouvrir
            </Link>
          </div>

          <div className="stats-grid reveal-up">
            {stats.map((stat) => (
              <article key={stat.label} className="stat-card">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="stat-label">{stat.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonials">
        <div className="section-heading">
          <p>Temoignages</p>
          <h2>Ils nous confient ce qui compte le plus</h2>
        </div>
        <div className="testimonial-grid">
          {[
            "« Une precision rare, une discretion absolue. »",
            "« Chaque demande est executee avec elegance. »",
            "« Le niveau de reactivite est juste exceptionnel. »",
          ].map((quote, i) => (
            <motion.blockquote
              key={quote}
              className="quote-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {quote}
            </motion.blockquote>
          ))}
        </div>
      </section>

      <section className="section services-mini">
        <div className="section-heading">
          <p>Services Signature</p>
          <h2>Un service sur mesure, pense dans le detail</h2>
        </div>
        <div className="service-grid">
          {serviceCards.slice(0, 3).map((card, index) => (
            <motion.article
              key={card.title}
              className="service-card"
              initial={{ opacity: 0, y: 42 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, rotateX: 4, rotateY: -2, scale: 1.02 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
            >
              <img src={card.image} alt={card.title} />
              <div className="service-content">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
