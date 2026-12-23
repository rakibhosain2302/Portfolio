import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SiCountingworkspro } from "react-icons/si";
import {
    FiMessageSquare, FiClipboard, FiCode, FiCheckCircle,
    FiUsers, FiRefreshCw, FiShield, FiCheck, FiTarget, FiPackage,
} from "react-icons/fi";

import AuroraText from "./GradientText/AuroraText";
import "../styles/Plan.css";

const steps = [
    {
        title: "Discovery",
        heading: "Discovery & Discussion",
        desc: "We talk through your idea, goals, requirements and design preferences to define a clear project scope before any code is written.",
        Icon: FiMessageSquare,
        points: ["Understand business goals", "Collect requirements & references", "Agree on scope and timeline"],
        outcome: "A shared, written understanding of what we are building, why, and by when.",
        deliverables: ["Project brief", "Feature list", "Timeline estimate"],
    },
    {
        title: "Planning",
        heading: "Planning & Setup",
        desc: "I plan the architecture, choose the right stack such as Laravel or React, and set up a clean development workflow.",
        Icon: FiClipboard,
        points: ["Project structure & architecture", "Tech stack selection", "Repository & environment setup"],
        outcome: "A solid technical foundation and a clear roadmap before development starts.",
        deliverables: ["Sitemap & user flow", "Database design", "Development roadmap"],
    },
    {
        title: "Development",
        heading: "Development",
        desc: "I build features step by step with clean, responsive code and share regular progress updates along the way.",
        Icon: FiCode,
        points: ["Responsive, reusable UI", "Secure backend & APIs", "Regular progress updates"],
        outcome: "Working features you can review and give feedback on as the project grows.",
        deliverables: ["Frontend UI", "Backend & APIs", "Progress demos"],
    },
    {
        title: "Launch",
        heading: "Testing & Launch",
        desc: "After thorough testing, bug fixing and optimization, I deploy the project and make sure everything runs smoothly.",
        Icon: FiCheckCircle,
        points: ["Testing & bug fixing", "Performance optimization", "Deployment & handover"],
        outcome: "A fast, stable, production-ready product, live and handed over to you.",
        deliverables: ["Live website", "Source code", "Post-launch support"],
    },
];

const principles = [
    { Icon: FiUsers, label: "Clear communication" },
    { Icon: FiRefreshCw, label: "Regular progress updates" },
    { Icon: FiShield, label: "Clean, maintainable code" },
];

const ease = [0.22, 1, 0.36, 1];

const MyProcess = () => {
    const trackRef = useRef(null);
    const [trackHeight, setTrackHeight] = useState(0);

    // Keep the rail length in sync with the content height
    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;
        const update = () => setTrackHeight(el.getBoundingClientRect().height);
        update();
        const observer = new ResizeObserver(update);
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    // Beam grows as the timeline scrolls through the viewport
    const { scrollYProgress } = useScroll({
        target: trackRef,
        offset: ["start 30%", "end 60%"],
    });
    const beamHeight = useTransform(scrollYProgress, [0, 1], [0, trackHeight]);
    const beamOpacity = useTransform(scrollYProgress, [0, 0.08], [0, 1]);

    return (
        <section className="py-5 text-light workflow-section" aria-labelledby="workflow-heading">
            <div className="container">
                <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease }}
                >
                    <h2 className="header-title mt-5 mb-4">
                        <SiCountingworkspro className="me-2 pop-up-icon" size={18} aria-hidden="true" />
                        How I Work
                    </h2>
                    <h2 id="workflow-heading" className="head-text">
                        My <AuroraText>Workflow</AuroraText>
                    </h2>
                    <p className="workflow-intro p-text">
                        A transparent, step-by-step process that takes every project from the first
                        conversation to a smooth, reliable launch.
                    </p>
                </motion.div>

                <div className="tl" ref={trackRef}>
                    {/* Rail + scroll-driven beam */}
                    <div className="tl-rail" aria-hidden="true">
                        <motion.div
                            className="tl-beam"
                            style={{ height: beamHeight, opacity: beamOpacity }}
                        />
                    </div>

                    <ol className="tl-list">
                        {steps.map(({ title, heading, desc, Icon, points, outcome, deliverables }, index) => {
                            const num = String(index + 1).padStart(2, "0");
                            return (
                                <li key={title} className="tl-item">
                                    {/* Sticky left column */}
                                    <div className="tl-sticky">
                                        <span className="tl-dot" aria-hidden="true">
                                            <span />
                                        </span>
                                        <div className="tl-label">
                                            <span className="tl-label__num">{num}</span>
                                            <span className="tl-label__title">{title}</span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <motion.div
                                        className="tl-content"
                                        initial={{ opacity: 0, y: 40 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.3 }}
                                        transition={{ duration: 0.6, ease }}
                                    >
                                        <span className="tl-mobile-label">
                                            {num} &middot; {title}
                                        </span>

                                        <article className="tl-card">
                                            <div className="tl-card__head">
                                                <span className="tl-card__icon">
                                                    <Icon aria-hidden="true" />
                                                </span>
                                                <h3 className="tl-card__title">{heading}</h3>
                                                <span className="tl-card__step">
                                                    Step {num} / {String(steps.length).padStart(2, "0")}
                                                </span>
                                            </div>

                                            <p className="tl-card__desc">{desc}</p>

                                            <div className="tl-card__outcome">
                                                <FiTarget aria-hidden="true" />
                                                <p>
                                                    <strong>Outcome:</strong> {outcome}
                                                </p>
                                            </div>

                                            <ul className="tl-card__points">
                                                {points.map((p) => (
                                                    <li key={p}>
                                                        <FiCheck aria-hidden="true" />
                                                        {p}
                                                    </li>
                                                ))}
                                            </ul>

                                            <div className="tl-card__deliverables">
                                                <span className="tl-card__deliverables-label">
                                                    <FiPackage aria-hidden="true" />
                                                    Deliverables
                                                </span>
                                                <ul>
                                                    {deliverables.map((d) => (
                                                        <li key={d}>{d}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </article>
                                    </motion.div>
                                </li>
                            );
                        })}
                    </ol>
                </div>

                <motion.ul
                    className="workflow-principles"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, delay: 0.2, ease }}
                >
                    {principles.map(({ Icon, label }) => (
                        <li key={label}>
                            <Icon aria-hidden="true" />
                            {label}
                        </li>
                    ))}
                </motion.ul>
            </div>
        </section>
    );
};

export default MyProcess;
