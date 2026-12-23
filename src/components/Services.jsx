import { motion } from 'framer-motion';
import { FiGlobe, FiSmartphone, FiCheck, FiArrowRight, FiDatabase } from 'react-icons/fi';
import { staggerContainer, staggerItem, fadeInUp } from '../utils/animationVariants';
import { TbApiApp } from "react-icons/tb";
import { SiHeroui, SiMysql, SiMariadb, SiRedis } from "react-icons/si";
import { FaLaravel } from "react-icons/fa6";
import { BsFront } from "react-icons/bs";
import { RiServiceFill } from "react-icons/ri";
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { services } from '../data/portfolioData';
import AuroraText from './GradientText/AuroraText';
import '../styles/Services.css';

const iconMap = {
  BsFront,
  FaLaravel,
  TbApiApp,
  FiGlobe,
  SiHeroui,
  FiSmartphone,
};


/*
 * Services laid out as a system architecture diagram: each service sits on
 * the layer of the stack it covers, left (user) to right (data), with
 * maintenance as a cross-cutting band underneath.
 */
const TIERS = [
  { key: "client", label: "Client", caption: "Every screen", ids: [3] },
  { key: "presentation", label: "Presentation", caption: "What users see", ids: [1, 6] },
  { key: "api", label: "API Layer", caption: "How it connects", ids: [4] },
  { key: "app", label: "Application", caption: "Business logic", ids: [2] },
  { key: "data", label: "Data", caption: "Stored & cached", infra: true },
];
const OPS_ID = 5;
const byId = Object.fromEntries(services.map((sv) => [sv.id, sv]));

const ServiceNode = ({ service, wide = false }) => {
  const Icon = iconMap[service.icon];
  return (
    <article
      className={`arch-node${wide ? " arch-node--wide" : ""}`}
      style={{ "--accent": service.color }}
    >
      <header className="arch-node__head">
        <span className="arch-node__icon"><Icon aria-hidden="true" /></span>
        <h3 className="arch-node__title">{service.title}</h3>
      </header>
      <p className="arch-node__desc">{service.description}</p>

      {service.features?.length > 0 && (
        <ul className="arch-node__features">
          {service.features.map((f) => (
            <li key={f}>
              <FiCheck aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      )}

      {service.tech?.length > 0 && (
        <div className="arch-node__tech" aria-label="Technologies used">
          {service.tech.map((t) => <span key={t}>{t}</span>)}
        </div>
      )}
    </article>
  );
};

/* Not a service: the storage the application layer talks to */
const DataNode = () => (
  <article className="arch-node arch-node--infra" style={{ "--accent": "#4479A1" }}>
    <header className="arch-node__head">
      <span className="arch-node__icon"><FiDatabase aria-hidden="true" /></span>
      <h3 className="arch-node__title">Database &amp; Cache</h3>
    </header>
    <p className="arch-node__desc">Relational data designed for integrity, with caching and queues for speed.</p>
    <ul className="arch-db">
      <li><SiMysql style={{ color: "#4479A1" }} aria-hidden="true" /> MySQL</li>
      <li><SiMariadb style={{ color: "#C49A6C" }} aria-hidden="true" /> MariaDB</li>
      <li><SiRedis style={{ color: "#FF4438" }} aria-hidden="true" /> Redis</li>
    </ul>
  </article>
);

export const Services = () => {
  const { ref, isInView } = useScrollAnimation();
  const state = isInView ? "visible" : "hidden";

  return (
    <section id="services" className="services" ref={ref} aria-labelledby="services-heading">
      <div className="container">
        <motion.div
          className="services-header text-center"
          initial="hidden"
          animate={state}
          variants={fadeInUp}
        >
          <h2 className="header-title mb-4">
            <RiServiceFill className="me-2 pop-up-icon" size={20} aria-hidden="true" />
            Services
          </h2>
          <h2 id="services-heading" className="section-title head-text">
            Smart Solutions <AuroraText className="auroratext">for Growing Businesses</AuroraText>
          </h2>
          <p className="section-subtitle services-subtitle p-text">
            End-to-end web development &mdash; from polished interfaces to reliable back ends &mdash;
            built for performance, security and long-term maintainability.
          </p>
        </motion.div>

        {/* ARCHITECTURE DIAGRAM */}
        <motion.div
          className="arch-board"
          initial="hidden"
          animate={state}
          variants={fadeInUp}
        >
          <div className="arch-board__bar" aria-hidden="true">
            <span className="arch-board__dots"><i /><i /><i /></span>
            <span className="arch-board__file">system-architecture.diagram</span>
            <span className="arch-board__legend">
              <span className="arch-board__legend-line" /> request flow
            </span>
          </div>

          <motion.div className="arch" variants={staggerContainer}>
            {TIERS.map((tier, i) => (
              <motion.div key={tier.key} className="arch-tier" variants={staggerItem}>
                <div className="arch-tier__head">
                  <span className="arch-tier__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="arch-tier__label">{tier.label}</span>
                  <span className="arch-tier__caption">{tier.caption}</span>
                </div>

                <div className={`arch-tier__body${tier.ids?.length > 1 ? " has-many" : ""}`}>
                  {tier.infra ? (
                    <DataNode />
                  ) : (
                    tier.ids.map((id) => <ServiceNode key={id} service={byId[id]} />)
                  )}

                  {i < TIERS.length - 1 && (
                    <span className="arch-link" aria-hidden="true"><i /></span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* cross-cutting: maintenance keeps every layer healthy */}
          <div className="arch-ops__ticks" aria-hidden="true">
            {TIERS.map((t) => <i key={t.key} />)}
          </div>
          <motion.div className="arch-ops" variants={fadeInUp}>
            <ServiceNode service={byId[OPS_ID]} wide />
          </motion.div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="services-cta"
          initial="hidden"
          animate={state}
          variants={fadeInUp}
        >
          <div>
            <h3 className="services-cta__title">Have a project in mind?</h3>
            <p className="services-cta__text">
              Let&apos;s discuss your requirements and build something reliable together.
            </p>
          </div>
          <a data-scroll-to="#contact" role="link" tabIndex={0} className="services-cta__btn">
            Let&apos;s Talk
            <FiArrowRight aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
