"use client";

import { motion } from "framer-motion";
import CountUp from "./CounterUp/ConterUp.jsx";
import { FaInfoCircle, FaLaptopCode, FaRegCalendarCheck, FaLayerGroup } from "react-icons/fa";
import { SiLaravel, SiReact, SiMysql, SiJavascript, SiNextdotjs } from "react-icons/si";
import GradientText from "./GradientText/GradientText.jsx";
import AuroraText from "./GradientText/AuroraText.jsx";
import { FiArrowRight, FiMessageCircle, FiMapPin, FiBriefcase, FiBookOpen, FiCode } from "react-icons/fi";
import { SiKnowledgebase } from "react-icons/si";

const ease = [0.22, 1, 0.36, 1];

// Cascading entrance for each block of a column
const group = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 40, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease },
  },
};

const stats = [
  { end: 2, label: "Years Of Experience", icon: FaRegCalendarCheck, color: "#10b981", featured: true },
  { end: 13, label: "Completed Projects", icon: FaLaptopCode, color: "#6366f1" },
  { end: 13, label: "Technologies Mastered", icon: FaLayerGroup, color: "#ec4899" },
];

const focus = [
  { icon: SiLaravel, label: "Laravel", color: "#FF2D20" },
  { icon: SiReact, label: "React", color: "#61DAFB" },
  { icon: SiNextdotjs, label: "Next.js", color: "#FFFFFF" },
  { icon: SiJavascript, label: "JavaScript", color: "#F7DF1E" },
  { icon: SiMysql, label: "MySQL", color: "#4479A1" },
];

const facts = [
  { icon: FiBriefcase, label: "Current Role", value: "Software Developer, Notore IT" },
  { icon: FiMapPin, label: "Based In", value: "Dhaka, Bangladesh" },
  { icon: FiBookOpen, label: "Education", value: "BSc in CSE (Ongoing)" },
  { icon: FiCode, label: "Focus", value: "Full Stack Software Developer" },
];

const inView = { once: true, amount: 0.25 };

export const About = () => {
  return (
    <div className="text-light">
      <div className="container ab-pad">
        <div className="row about-layout align-items-center gx-0 gx-lg-5 gy-5">
          {/* LEFT — About Me */}
          <motion.section
            className="col-lg-6 col-12 about-section text-center text-lg-start"
            variants={group}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
          >
            <motion.h2 className="header-title mb-4" variants={item}>
              <FaInfoCircle className="me-1 pop-up-icon" aria-hidden="true" /> <span>About Me</span>
            </motion.h2>

            <motion.div
              className="d-flex justify-content-center justify-content-lg-start"
              variants={item}
            >
              <h2 className="fw-bold display-5 about-title">
                <GradientText
                  animationSpeed={10}
                  direction="horizontal"
                  pauseOnHover={true}
                  yoyo={true}
                  showBorder={false}
                  className="text-gradient"
                >
                  Creating Interactive Web Experiences
                </GradientText>
              </h2>
            </motion.div>

            <motion.div className="about-divider mx-auto mx-lg-0" variants={item} aria-hidden="true">
              <motion.span
                className="about-divider-fill"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease, delay: 0.4 }}
              />
            </motion.div>

            <motion.div className="about-bio" variants={item}>
              <p>
                I&apos;m <strong>Rakib Hosain</strong>, a Full Stack Developer based in Dhaka,
                Bangladesh, currently working as a <strong>Software Developer at Notore IT Ltd.</strong>
              </p>
              <p>
                With a Diploma in Computer Science and Technology and a BSc in CSE in progress, I
                combine a solid technical foundation with hands-on experience in Laravel, React and
                modern JavaScript &mdash; focused on clean code, performance and great user experience.
              </p>
            </motion.div>

            <motion.dl className="about-facts" variants={item}>
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="about-fact">
                  <span className="about-fact__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                </div>
              ))}
            </motion.dl>

            <motion.ul
              className="about-focus justify-content-center justify-content-lg-start"
              variants={item}
              aria-label="Main technologies"
            >
              {focus.map(({ icon: Icon, label, color }) => (
                <li key={label} className="about-focus-chip" style={{ "--chip-color": color }}>
                  <Icon aria-hidden="true" /> {label}
                </li>
              ))}
            </motion.ul>

            <motion.div
              className="about-cta justify-content-center justify-content-lg-start"
              variants={item}
            >
              <a data-scroll-to="#project" role="link" tabIndex={0} className="about-btn about-btn--primary">
                Explore My Projects <FiArrowRight aria-hidden="true" />
              </a>
              <a data-scroll-to="#contact" role="link" tabIndex={0} className="about-btn about-btn--ghost">
                <FiMessageCircle aria-hidden="true" /> Get in Touch
              </a>
            </motion.div>
          </motion.section>

          {/* RIGHT — Get to Know Me */}
          <motion.section
            className="col-lg-6 col-12 about-stats-col text-center text-lg-start"
            variants={group}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
          >
            <div className="about-panel">
              <span className="about-panel-orb" aria-hidden="true" />
              <motion.h6 className="header-title mb-3" variants={item}>
                <SiKnowledgebase className="me-1 pop-up-icon" aria-hidden="true" /> <span>Get to Know Me</span>
              </motion.h6>
              <motion.h2 className="fw-bold head-text about-panel-title" variants={item}>
                Crafting <AuroraText>My Journey</AuroraText>
              </motion.h2>
              <motion.p className="text-white about-journey-text p-text mx-auto mx-lg-0" variants={item}>
                A quick snapshot of my experience, the work I&apos;ve shipped and the tools I use every day.
              </motion.p>

              <div className="about-bento mt-4">
                {stats.map(({ featured, ...stat }) => (
                  <CountUp
                    key={stat.label}
                    {...stat}
                    variants={cardItem}
                    className={featured ? "stat-featured" : ""}
                  />
                ))}
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
};
