import { motion } from "framer-motion";
import AuroraText from "./GradientText/AuroraText";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { fadeInUp, staggerContainer, staggerItem } from "../utils/animationVariants";
import { PiPathBold } from "react-icons/pi";
import { FaGraduationCap, FaBriefcase, FaUniversity } from "react-icons/fa";
import { FiMapPin, FiCalendar, FiAward, FiClock, FiBriefcase } from "react-icons/fi";

import "../styles/Milestones.css";

/* "x years y months" between two dates (end defaults to today); both months count, like LinkedIn */
const getDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();
    const months =
        (end.getFullYear() - start.getFullYear()) * 12 +
        (end.getMonth() - start.getMonth()) + 1;

    const years = Math.floor(months / 12);
    const rest = months % 12;
    const parts = [];
    if (years > 0) parts.push(`${years} year${years > 1 ? "s" : ""}`);
    if (rest > 0) parts.push(`${rest} month${rest > 1 ? "s" : ""}`);
    return parts.join(" ") || "< 1 month";
};

const experience = [
    {
        role: "Software Developer",
        org: "Notore IT Ltd.",
        location: "Dhaka, Bangladesh",
        period: "Jul 2026 — Present",
        startDate: "2026-07-01",
        current: true,
        tags: ["Full-time", "Onsite"],
    },
    {
        role: "Laravel Developer",
        org: "Isotope IT Ltd.",
        location: "Dhaka, Bangladesh",
        period: "May 2025 — Jun 2026",
        startDate: "2025-05-01",
        endDate: "2026-06-30",
        tags: ["Full-time", "Hybrid"],
    },
];

const education = [
    {
        role: "BSc in Computer Science and Engineering",
        org: "Northern University Bangladesh",
        location: "Dhaka, Bangladesh",
        period: "2025 — Present",
        current: true,
        // Put your current CGPA here, e.g. "3.75" — until then it shows "In Progress"
        cgpa: "",
        cgpaScale: "4.00",
        description:
            "Currently pursuing a Bachelor’s degree in Computer Science and Engineering, focusing on software development, problem-solving, and modern web technologies.",
    },
    {
        role: "Diploma in Engineering, Computer Science and Technology",
        org: "Chattogram Polytechnic Institute",
        location: "Chattogram, Bangladesh",
        cgpa: "3.43",
        cgpaScale: "4.00",
        description:
            "Strengthened core technical skills and developed a practical, hands-on approach to problem-solving.",
    },
];

const TimelineItem = ({ item, OrgIcon }) => (
    <motion.li className="milestone-item" variants={staggerItem}>
        <span className={`milestone-dot${item.current ? " is-current" : ""}`} aria-hidden="true" />

        <article className="milestone-card">
            <div className="milestone-card__top">
                {item.period && (
                    <span className="milestone-pill">
                        <FiCalendar aria-hidden="true" />
                        {item.period}
                    </span>
                )}
                {item.current && <span className="milestone-status">Current</span>}
            </div>

            <h4 className="milestone-card__title">{item.role}</h4>
            <p className="milestone-card__org">
                <OrgIcon aria-hidden="true" />
                {item.org}
            </p>

            {(item.location || item.cgpa !== undefined || item.startDate) && (
                <ul className="milestone-meta">
                    {item.location && (
                        <li>
                            <FiMapPin aria-hidden="true" />
                            {item.location}
                        </li>
                    )}
                    {item.cgpa !== undefined && (
                        <li>
                            <FiAward aria-hidden="true" />
                            {item.cgpa
                                ? `CGPA ${item.cgpa} / ${item.cgpaScale}${item.current ? " (Current)" : ""}`
                                : "CGPA: In Progress"}
                        </li>
                    )}
                    {item.startDate && (
                        <li suppressHydrationWarning>
                            <FiClock aria-hidden="true" />
                            {getDuration(item.startDate, item.endDate)}
                        </li>
                    )}
                </ul>
            )}

            {item.description && <p className="milestone-card__desc">{item.description}</p>}

            {item.tags && (
                <div className="milestone-tags">
                    {item.tags.map((tag) => (
                        <span key={tag} className="milestone-tag">{tag}</span>
                    ))}
                </div>
            )}
        </article>
    </motion.li>
);

const TimelineColumn = ({ title, Icon, orgIcon, items, state }) => (
    <div className="col-12 col-lg-6">
        <div className="milestone-column">
            <div className="milestone-column__head">
                <span className="milestone-column__icon">
                    <Icon aria-hidden="true" />
                </span>
                <h3 className="milestone-column__title">{title}</h3>
                <span className="milestone-column__count">
                    {String(items.length).padStart(2, "0")}
                </span>
            </div>

            <motion.ol
                className="milestone-timeline"
                initial="hidden"
                animate={state}
                variants={staggerContainer}
            >
                {items.map((item) => (
                    <TimelineItem key={item.role} item={item} OrgIcon={orgIcon} />
                ))}
            </motion.ol>
        </div>
    </div>
);

export const Milestones = () => {
    const { ref, isInView } = useScrollAnimation();
    const state = isInView ? "visible" : "hidden";

    return (
        <section className="container py-5 career-section" ref={ref} aria-labelledby="milestones-heading">
            {/* Title */}
            <motion.div
                className="text-center mb-5 mr-bottom"
                initial="hidden"
                animate={state}
                variants={fadeInUp}
            >
                <h2 className="header-title mb-4">
                    <PiPathBold className="me-2 pop-up-icon" size={18} aria-hidden="true" />
                    Milestones
                </h2>
                <h2 id="milestones-heading" className="head-text">
                    My <AuroraText className="fs-1 fw-bold">Career Timeline</AuroraText>
                </h2>
                <p className="Career-text p-text">
                    A combination of formal education and hands-on industry experience that
                    shapes how I design, build and ship software.
                </p>
            </motion.div>

            <div className="row g-4 g-lg-5">
                <TimelineColumn title="Experience" Icon={FaBriefcase} orgIcon={FiBriefcase} items={experience} state={state} />
                <TimelineColumn title="Education" Icon={FaGraduationCap} orgIcon={FaUniversity} items={education} state={state} />
            </div>
        </section>
    );
};
