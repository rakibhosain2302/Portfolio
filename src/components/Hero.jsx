"use client";

import { useRef } from "react";
import Image from "next/image";
import {
    motion,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";
import GradientText from "./GradientText/GradientText.jsx";
import { Container, Row } from "react-bootstrap";
import { Typewriter } from "react-simple-typewriter";
import { FiArrowRight, FiMessageCircle, FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin, FiCode } from "react-icons/fi";
import { SiReact, SiNextdotjs, SiLaravel, SiPhp, SiJavascript, SiMysql, SiTailwindcss } from "react-icons/si";
import heroImg from "../assets/hero.webp";

const ease = [0.22, 1, 0.36, 1];

// Parent orchestrates a cascading entrance of every hero line
const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
    hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.8, ease },
    },
};

// Each word of the name slides up from behind a mask
const nameWord = {
    hidden: { y: "110%" },
    visible: { y: "0%", transition: { duration: 0.9, ease } },
};

// The CV file lives in /public — replace public/Rakib-Hosain-Resume.pdf to update it.
const RESUME_URL = "/Rakib-Hosain-Resume.pdf";

const roles = [
    " Full Stack Developer",
    " Laravel & PHP Developer",
    " React & Next.js Developer",
    " REST API Specialist",
    " Clean Code Enthusiast",
];

const stats = [
    { value: "2+", label: "Years Experience" },
    { value: "12+", label: "Projects Completed" },
    { value: "Remote\u2009·\u2009Onsite\u2009·\u2009Hybrid", label: "Flexible Work Mode", text: true },
];

const stack = [
    { Icon: SiLaravel, name: "Laravel", color: "#FF2D20" },
    { Icon: SiPhp, name: "PHP", color: "#777BB4" },
    { Icon: SiReact, name: "React", color: "#61DAFB" },
    { Icon: SiNextdotjs, name: "Next.js", color: "#FFFFFF" },
    { Icon: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
    { Icon: SiTailwindcss, name: "Tailwind CSS", color: "#38BDF8" },
    { Icon: SiMysql, name: "MySQL", color: "#4479A1" },
];

// Add a profile URL to show a network; entries without one are hidden.
const socials = [
    { Icon: FiGithub, href: "https://github.com/rakibhosain2302", label: "GitHub" },
    { Icon: FiLinkedin, href: "", label: "LinkedIn" },
    { Icon: FiMail, href: "mailto:rakibhosain.webdev@gmail.com", label: "Email" },
].filter((s) => s.href);

// Per-brand icon animations (see globals.css)
const SOCIAL_ICON_CLASS = { GitHub: "gh-icon", LinkedIn: "li-icon", Email: "mail-icon" };


export default function Hero() {
    const sectionRef = useRef(null);
    const reduceMotion = useReducedMotion();

    // Subtle parallax while scrolling past the hero
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });
    const imageY = useTransform(scrollYProgress, [0, 1], [0, 90]);
    const textY = useTransform(scrollYProgress, [0, 1], [0, 40]);
    const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);

    // 3D tilt that follows the mouse (motion values → no React re-renders)
    const tiltX = useMotionValue(0);
    const tiltY = useMotionValue(0);
    const springCfg = { stiffness: 150, damping: 18, mass: 0.6 };
    const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [8, -8]), springCfg);
    const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-10, 10]), springCfg);
    const glareX = useTransform(tiltX, [-0.5, 0.5], ["20%", "80%"]);
    const glareY = useTransform(tiltY, [-0.5, 0.5], ["20%", "80%"]);

    const handlePointerMove = (e) => {
        if (reduceMotion || e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
        tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const resetTilt = () => {
        tiltX.set(0);
        tiltY.set(0);
    };

    return (
        <section id="home" className="hero" ref={sectionRef}>
            <div className="text-light min-vh-100 d-flex align-items-center position-relative">
                <Container>
                    <Row className="align-items-center">
                        {/* Left Side - Text */}
                        <motion.div
                            className="col-lg-6 col-12 col-md-order-1 hero-top"
                            variants={container}
                            initial="hidden"
                            animate="visible"
                            style={{ y: textY, opacity: fade }}
                        >
                            <motion.p className="hello" variants={item}>
                                <span className="wave">👋</span> HELLO, I&apos;M
                            </motion.p>

                            <h1 className="fw-bold name" aria-label="Rakib Hosain">
                                {["Rakib", "Hosain"].map((word) => (
                                    <span className="name-mask" key={word} aria-hidden="true">
                                        <motion.span className="name-word" variants={nameWord}>
                                            {word}
                                        </motion.span>
                                    </span>
                                ))}
                            </h1>

                            <motion.h2
                                className="d-flex align-items-center hero-type-line"
                                variants={item}
                            >
                                <span className="A">A</span>
                                <GradientText
                                    colors={['#a5b4fc', '#c4b5fd', '#e0e7ff', '#a5b4fc']}
                                    animationSpeed={10}
                                    direction="horizontal"
                                    pauseOnHover={true}
                                    yoyo={true}
                                    showBorder={false}
                                    showCursor
                                    className="gradient-typewriter fw-bold">
                                    <Typewriter
                                        words={roles}
                                        loop={true}
                                        cursor
                                        cursorStyle="_"
                                        typeSpeed={70}
                                        deleteSpeed={50}
                                        delaySpeed={1500}
                                    />
                                </GradientText>
                            </motion.h2>

                            <motion.p className="mt-3 hr-subtitle p-text" variants={item}>
                                I design and build fast, secure and scalable web applications with{" "}
                                <strong>Laravel</strong>, <strong>React</strong> and <strong>Next.js</strong> &mdash;
                                from clean, responsive interfaces to robust back ends and APIs.
                            </motion.p>

                            {/* Call to action */}
                            <motion.div className="hero-cta" variants={item}>
                                <a data-scroll-to="#project" role="link" tabIndex={0} className="hero-btn hero-btn--primary">
                                    View My Work <FiArrowRight aria-hidden="true" />
                                </a>
                                <a data-scroll-to="#contact" role="link" tabIndex={0} className="hero-btn hero-btn--ghost">
                                    <FiMessageCircle aria-hidden="true" /> Let&apos;s Talk
                                </a>
                                {RESUME_URL && (
                                    <a href={RESUME_URL} className="hero-btn hero-btn--ghost" download>
                                        <FiDownload aria-hidden="true" /> Download Resume
                                    </a>
                                )}
                            </motion.div>

                            {/* Stats */}
                            <motion.ul className="hero-stats" variants={item}>
                                {stats.map((stat) => (
                                    <li key={stat.label}>
                                        <span className={`hero-stats__value${stat.text ? " hero-stats__value--text" : ""}`}>
                                            {stat.value}
                                        </span>
                                        <span className="hero-stats__label">{stat.label}</span>
                                    </li>
                                ))}
                            </motion.ul>

                            {/* Stack + socials */}
                            <motion.div className="hero-meta" variants={item}>
                                <div className="hero-stack">
                                    <span className="hero-meta__label">Tech I use</span>
                                    <ul>
                                        {stack.map(({ Icon, name, color }) => (
                                            <li key={name} title={name}>
                                                <Icon color={color} aria-hidden="true" />
                                                <span className="visually-hidden">{name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="hero-social">
                                    <span className="hero-meta__label">Follow</span>
                                    <ul>
                                        {socials.map(({ Icon, href, label }) => (
                                            <li key={label}>
                                                <a
                                                    href={href}
                                                    aria-label={label}
                                                    title={label}
                                                    {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                                                >
                                                    <Icon className={SOCIAL_ICON_CLASS[label]} aria-hidden="true" />
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Right Side - Image */}
                        <div className="col-lg-6 col-12 text-center right-col col-md-order-2">
                            <motion.div
                                className="hero-visual-wrap"
                                style={{ y: imageY }}
                                initial={{ opacity: 0, scale: 0.9, filter: "blur(12px)" }}
                                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                transition={{ duration: 1.1, ease, delay: 0.35 }}
                            >
                                <div className="hero-glow" aria-hidden="true" />

                                <motion.div
                                    className="hero-visual"
                                    style={{ rotateX, rotateY }}
                                    onPointerMove={handlePointerMove}
                                    onPointerLeave={resetTilt}
                                >
                                    <Image
                                        src={heroImg}
                                        alt="Rakib Hosain"
                                        className="hero-imageV2"
                                        priority
                                        placeholder="blur"
                                    />
                                    <motion.span
                                        className="hero-shine"
                                        aria-hidden="true"
                                        style={{ "--shine-x": glareX, "--shine-y": glareY }}
                                    />
                                </motion.div>

                                {/* Info chips below the photo (keeps the image clear) */}
                                <motion.ul
                                    className="hero-info"
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, ease, delay: 1.1 }}
                                >
                                    <li className="hero-info__item hero-info__item--status">
                                        <span className="live-dot" aria-hidden="true" />
                                        Available for Work
                                    </li>
                                    <li className="hero-info__item">
                                        <FiMapPin className="hero-info__icon" aria-hidden="true" />
                                        <span className="hero-info__full">Dhaka, Bangladesh</span>
                                        <span className="hero-info__short" aria-hidden="true">Dhaka, BD</span>
                                        {/* Bangladesh flag (inline SVG: emoji flags don't show on Windows) */}
                                        <svg className="hero-info__flag" viewBox="0 0 10 6" aria-hidden="true">
                                            <rect width="10" height="6" fill="#006a4e" />
                                            <circle cx="4.5" cy="3" r="2" fill="#f42a41" />
                                        </svg>
                                    </li>
                                    <li className="hero-info__item">
                                        <FiCode className="hero-info__icon hero-info__icon--code" aria-hidden="true" />
                                        <span className="hero-info__full">Laravel · React.js · Next.js</span>
                                        <span className="hero-info__short" aria-hidden="true">Laravel · React · Next.js</span>
                                    </li>
                                </motion.ul>
                            </motion.div>
                        </div>
                    </Row>
                </Container>

                {/* Scroll cue */}
                <motion.a
                    data-scroll-to="#about" role="link" tabIndex={0}
                    className="scroll-cue d-none d-lg-flex"
                    aria-label="Scroll to About section"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease, delay: 1.6 }}
                >
                    <span className="scroll-cue-mouse"><span className="scroll-cue-wheel" /></span>
                    <span className="scroll-cue-text">Scroll</span>
                </motion.a>
            </div>
        </section>
    );
}
