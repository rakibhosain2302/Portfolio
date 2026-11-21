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
import { MdShareLocation } from "react-icons/md";
import { TbCircleDotted } from "react-icons/tb";
import { MdOutlineCloudDownload } from "react-icons/md";
import { MdOutlineVisibility } from "react-icons/md";
import { MdOutlineChat } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import { FiLinkedin } from "react-icons/fi";
import GlareHover from "./GlareHover/GlareHover";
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

const stats = [
    { color: "var(--bs-success)", text: "2+ Years Experience" },
    { color: "var(--bs-blue)", text: "12+ Projects Completed" },
    { color: "var(--bs-purple)", text: "Remote Friendly" },
];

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
                            className="col-lg-7 col-12 col-md-order-1 hero-top"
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

                            <motion.h3
                                className="text-success d-flex align-items-center hero-type-line"
                                variants={item}
                            >
                                <span className="A">A</span>
                                <GradientText
                                    colors={['#5227FF', '#FF9FFC', '#B497DF', '#4079ff', '#4079ff']}
                                    animationSpeed={10}
                                    direction="horizontal"
                                    pauseOnHover={true}
                                    yoyo={true}
                                    showBorder={false}
                                    showCursor
                                    className="gradient-typewriter fw-bold">
                                    <Typewriter
                                        words={[
                                            " Full Stack Developer",
                                            " PHP & Laravel Expert",
                                            " JavaScript (ES6+)",
                                            " React.Js with API Integration",
                                            " Building Scalable Web Applications",
                                            " Crafting Modern & Responsive UI",
                                            " Clean Code & Performance Focused",
                                            " Building Dynamic UI with React.Js",
                                        ]}
                                        loop={true}
                                        cursor
                                        cursorStyle="_"
                                        typeSpeed={70}
                                        deleteSpeed={50}
                                        delaySpeed={1500}
                                    />
                                </GradientText>
                            </motion.h3>

                            <motion.p className="mt-3 hr-subtitle p-text" variants={item}>
                                Full Stack Developer specializing in React.js and Laravel, focused on building fast, secure, and scalable web solutions.
                            </motion.p>

                            {/* Experience Badges */}
                            <motion.div
                                className="d-flex gap-4 mt-3 align-items-center flex-wrap experience"
                                variants={item}
                            >
                                {stats.map((stat) => (
                                    <div className="d-flex align-items-center gap-2 stat-pill" key={stat.text}>
                                        <span className="rotate-icon icon-box">
                                            <TbCircleDotted color={stat.color} size={20} />
                                        </span>
                                        <p className="mb-0">{stat.text}</p>
                                    </div>
                                ))}
                            </motion.div>

                            {/* Buttons */}
                            <motion.div className="mt-4 d-flex gap-3 hero-actions" variants={item}>
                                <button className="hro-btn hero-action-btn">
                                    <GlareHover
                                        width="220px"
                                        height="100%"
                                        background="linear-gradient(120deg, #4e54c8, #8f94fb)"
                                        borderRadius="8px"
                                        borderColor="rgba(99, 102, 241, 0.6)"
                                        glareColor="#ffffff"
                                        className="p-2 d-block expolor-btn text-white"
                                    >
                                        <MdOutlineCloudDownload size={20} className="me-2 btn-icon" />
                                        Download Resume
                                    </GlareHover>
                                </button>
                                <a href="#project" className="hro-btn hero-action-btn d-inline-block">
                                    <GlareHover
                                        width="220px"
                                        height="100%"
                                        background="rgba(99, 102, 241, 0.1)"
                                        borderRadius="8px"
                                        borderColor="rgba(99, 102, 241, 0.6)"
                                        glareColor="#ffffff"
                                        className="p-2 d-block expolor-btn text-white"
                                    >
                                        <MdOutlineVisibility size={20} className="me-2 btn-icon" />
                                        Explore My Work
                                    </GlareHover>
                                </a>
                                <a href="#contact" className="hro-btn hero-action-btn d-inline-block">
                                    <GlareHover
                                        width="220px"
                                        height="100%"
                                        background="rgba(99, 102, 241, 0.1)"
                                        borderRadius="8px"
                                        borderColor="rgba(99, 102, 241, 0.6)"
                                        glareColor="#ffffff"
                                        className="p-2 d-block expolor-btn text-white"
                                    >
                                        <MdOutlineChat size={20} className="me-2 btn-icon" />
                                        Let&apos;s Talk
                                    </GlareHover>
                                </a>
                            </motion.div>

                            {/* Social Links */}
                            <motion.div className="social-container mt-4 hero-socials" variants={item}>
                                <a href="https://github.com/rakibhosain2302" target="_blank" rel="noreferrer"><FaGithub className="github" /> <strong className="md-mt-2">github</strong></a>
                                <a href="#"><FiLinkedin className="linkedin" /> <strong className="md-mt-2">linkedIn</strong></a>
                            </motion.div>
                        </motion.div>

                        {/* Right Side - Image */}
                        <div className="col-lg-5 col-12 text-center right-col col-md-order-2">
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

                                    <motion.span
                                        className="badge-work"
                                        initial={{ opacity: 0, y: -12, scale: 0.8 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        transition={{ duration: 0.6, ease, delay: 1.1 }}
                                    >
                                        <span className="live-dot" aria-hidden="true" />
                                        Available for Work
                                    </motion.span>

                                    <motion.p
                                        className="mt-2 location"
                                        initial={{ opacity: 0, x: -16 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.6, ease, delay: 1.25 }}
                                    >
                                        <span className="l-icon"><MdShareLocation className="location-icon" /></span>
                                        <strong className="md-mt-1">Dhaka, Bangladesh</strong>
                                    </motion.p>
                                </motion.div>
                            </motion.div>
                        </div>
                    </Row>
                </Container>

                {/* Scroll cue */}
                <motion.a
                    href="#about"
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
