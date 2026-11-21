"use client";

import { motion } from "framer-motion";
import CountUp from "./CounterUp/ConterUp.jsx";
import { FaInfoCircle, FaLaptopCode, FaRegCalendarCheck, FaLayerGroup } from "react-icons/fa";
import { SiLaravel, SiReact, SiMysql, SiJavascript } from "react-icons/si";
import GradientText from "./GradientText/GradientText.jsx";
import AuroraText from "./GradientText/AuroraText.jsx";
import GlareHover from "./GlareHover/GlareHover";
import { GoProjectSymlink } from "react-icons/go";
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
  { icon: SiReact, label: "React.js", color: "#61DAFB" },
  { icon: SiLaravel, label: "Laravel", color: "#FF2D20" },
  { icon: SiJavascript, label: "JavaScript", color: "#F7DF1E" },
  { icon: SiMysql, label: "MySQL", color: "#4479A1" },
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
              <FaInfoCircle className="me-1 pop-up-icon" /> <span>About Me</span>
            </motion.h2>

            <motion.div
              className="d-flex justify-content-center justify-content-lg-start"
              variants={item}
            >
              <h1 className="fw-bold display-5 about-title">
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
              </h1>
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

            <motion.p className="lead text-white about-intro mx-auto mx-lg-0" variants={item}>
              Passionate full-stack developer crafting digital experiences with modern technologies and creative solutions.
            </motion.p>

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
              className="d-flex justify-content-center justify-content-lg-start gap-3 mt-4 about-actions"
              variants={item}
            >
              <a href="#project" className="d-inline-block">
                <GlareHover
                  width="230px"
                  height="100%"
                  background="linear-gradient(120deg, #4e54c8, #8f94fb)"
                  borderRadius="8px"
                  borderColor="rgba(99, 102, 241, 0.6)"
                  glareColor="#ffffff"
                  className="p-2 d-block expolor-btn text-white"
                >
                  <GoProjectSymlink className="me-2 pop-up-icon" color="white" size={20} /> Explore My Projects
                </GlareHover>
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
                <SiKnowledgebase className="me-1 pop-up-icon" /> <span>Get to Know Me</span>
              </motion.h6>
              <motion.h1 className="fw-bold head-text about-panel-title" variants={item}>
                Crafting <AuroraText>My Journey</AuroraText>
              </motion.h1>
              <motion.p className="text-white about-journey-text p-text mx-auto mx-lg-0" variants={item}>
                Discover my journey and expertise through numbers that speak louder than words.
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
