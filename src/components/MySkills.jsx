import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import LogoLoop from "./Logo/LogoLoop";
import AuroraText from "./GradientText/AuroraText";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { fadeInUp, staggerContainer, staggerItem } from "../utils/animationVariants";
import {
    SiReact, SiNextdotjs, SiTailwindcss, SiLaravel, SiPhp, SiBootstrap, SiJquery,
    SiJavascript, SiMysql, SiHtml5, SiCss, SiUbuntu, SiRedis, SiCpanel,
    SiMariadb, SiGithub, SiGithubcopilot, SiSecurityscorecard
} from "react-icons/si";
import { TbSql, TbBrandVscode, TbPlugConnected } from "react-icons/tb";
import { FiLayout, FiServer, FiDatabase, FiTool, FiCpu, FiUsers, FiCheck } from "react-icons/fi";
import "../styles/MySkills.css";

/* Single source of truth for every technology (with a logo) in this section */
const tech = {
    react: { Icon: SiReact, name: "React.js", color: "#61DAFB", href: "https://react.dev" },
    nextjs: { Icon: SiNextdotjs, name: "Next.js", color: "#FFFFFF", href: "https://nextjs.org" },
    javascript: { Icon: SiJavascript, name: "JavaScript (ES6)", color: "#F7DF1E", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    jquery: { Icon: SiJquery, name: "jQuery", color: "#0769AD", href: "https://jquery.com" },
    html: { Icon: SiHtml5, name: "HTML5", color: "#E34F26", href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    css: { Icon: SiCss, name: "CSS3", color: "#1572B6", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    tailwind: { Icon: SiTailwindcss, name: "Tailwind CSS", color: "#38BDF8", href: "https://tailwindcss.com" },
    bootstrap: { Icon: SiBootstrap, name: "Bootstrap 5", color: "#7952B3", href: "https://getbootstrap.com" },
    php: { Icon: SiPhp, name: "PHP", color: "#777BB4", href: "https://www.php.net" },
    laravel: { Icon: SiLaravel, name: "Laravel", color: "#FF2D20", href: "https://laravel.com" },
    redis: { Icon: SiRedis, name: "Redis", color: "#FF4438", href: "https://redis.io" },
    websocket: { Icon: TbPlugConnected, name: "WebSocket", color: "#A5B4FC", href: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API" },
    mysql: { Icon: SiMysql, name: "MySQL", color: "#4479A1", href: "https://www.mysql.com" },
    mariadb: { Icon: SiMariadb, name: "MariaDB", color: "#C49A6C", href: "https://mariadb.org" },
    sql: { Icon: TbSql, name: "SQL", color: "#E0E7FF", href: "https://developer.mozilla.org/en-US/docs/Glossary/SQL" },
    github: { Icon: SiGithub, name: "Git & GitHub", color: "#FFFFFF", href: "https://github.com" },
    linux: { Icon: SiUbuntu, name: "Linux (Ubuntu)", color: "#E95420", href: "https://ubuntu.com" },
    cpanel: { Icon: SiCpanel, name: "cPanel", color: "#FF6C2C", href: "https://cpanel.net" },
    vscode: { Icon: TbBrandVscode, name: "VS Code", color: "#22A6F2", href: "https://code.visualstudio.com" },
    copilot: { Icon: SiGithubcopilot, name: "GitHub Copilot", color: "#FFFFFF", href: "https://github.com/features/copilot" },
};

/*
 * items:    technologies with a logo (keys of `tech`)
 * concepts: practices & know-how, shown as plain chips
 */
const categories = [
    {
        title: "Frontend Development",
        description: "Fast, responsive and accessible interfaces built from clean, reusable components.",
        Icon: FiLayout,
        accent: "#61DAFB",
        items: ["react", "nextjs", "javascript", "jquery", "html", "css", "tailwind", "bootstrap"],
        concepts: ["Responsive Web Design", "Mobile-First Design"],
    },
    {
        title: "Backend Development",
        description: "Secure Laravel back ends with REST APIs, payments and real-time features.",
        Icon: FiServer,
        accent: "#FF2D20",
        items: ["php", "laravel", "redis", "websocket"],
        concepts: [
            "RESTful API Development",
            "Eloquent ORM",
            "Authentication & Authorization",
            "Roles & Permissions",
            "Payment Gateway Integration",
            "Queues & Caching",
        ],
    },
    {
        title: "Databases",
        description: "Well-structured relational schemas and queries tuned for speed and data integrity.",
        Icon: FiDatabase,
        accent: "#4479A1",
        items: ["mysql", "mariadb", "sql"],
        concepts: ["Database Design", "Query Optimization"],
    },
    {
        title: "DevOps & Tools",
        description: "A Git-based workflow, Linux and cPanel deployments, and AI-assisted coding.",
        Icon: FiTool,
        accent: "#a5b4fc",
        items: ["github", "linux", "cpanel", "vscode", "copilot"],
        concepts: ["Application Deployment", "AI-Assisted Development"],
    },
    {
        title: "Software Engineering",
        description: "Maintainable architecture, tested code and confident production debugging.",
        Icon: FiCpu,
        accent: "#c4b5fd",
        items: [],
        concepts: [
            "MVC Architecture",
            "Object-Oriented Programming",
            "Application Architecture & Design",
            "Unit & Feature Testing",
            "Code Review",
            "Performance Optimization",
            "Production Debugging & Troubleshooting",
        ],
    },
    {
        title: "Soft Skills",
        description: "How I collaborate with teams and clients, from the first brief to delivery.",
        Icon: FiUsers,
        accent: "#34d399",
        items: [],
        concepts: [
            "Problem Solving",
            "Clear Communication",
            "Teamwork & Collaboration",
            "Attention to Detail",
            "Time & Task Management",
        ],
    },
];

const loopLogos = Object.values(tech).map(({ Icon, name, color, href }) => ({
    node: <Icon color={color} aria-hidden="true" />,
    title: name,
    href,
}));

export const MySkill = () => {
    const { ref, isInView } = useScrollAnimation();
    const [config, setConfig] = useState({ logoHeight: 44, gap: 56 });

    useEffect(() => {
        const updateSize = () => {
            const width = window.innerWidth;
            if (width < 480) setConfig({ logoHeight: 28, gap: 28 });
            else if (width < 768) setConfig({ logoHeight: 34, gap: 38 });
            else if (width < 1024) setConfig({ logoHeight: 40, gap: 48 });
            else setConfig({ logoHeight: 44, gap: 56 });
        };

        updateSize();
        window.addEventListener("resize", updateSize);
        return () => window.removeEventListener("resize", updateSize);
    }, []);

    const state = isInView ? "visible" : "hidden";

    return (
        <section className="myskills-section text-white" ref={ref} aria-labelledby="skills-heading">
            {/* HEADER */}
            <motion.div className="text-center" initial="hidden" animate={state} variants={fadeInUp}>
                <h2 className="header-title mb-3">
                    <SiSecurityscorecard className="me-2 pop-up-icon" size={20} aria-hidden="true" />
                    My Tech Stack
                </h2>

                <h2 id="skills-heading" className="fw-bold mb-2 head-text">
                    Skills & <AuroraText>Technologies</AuroraText>
                </h2>

                <p className="content p-text skills-intro">
                    The tools and practices I use every day to ship production web applications &mdash;
                    from responsive, pixel-perfect interfaces to secure, scalable Laravel back ends
                    and the servers they run on.
                </p>
            </motion.div>

            {/* CATEGORY CARDS */}
            <motion.div
                className="row g-4 skills-grid"
                initial="hidden"
                animate={state}
                variants={staggerContainer}
            >
                {categories.map(({ title, description, Icon, accent, items, concepts }) => {
                    const total = items.length + concepts.length;
                    return (
                    <div key={title} className="col-12 col-md-6">
                        <motion.article
                            className="skill-category"
                            style={{ "--accent": accent }}
                            variants={staggerItem}
                        >
                            <header className="skill-category__head">
                                <span className="skill-category__icon">
                                    <Icon aria-hidden="true" />
                                </span>
                                <div className="flex-grow-1">
                                    <h3 className="skill-category__title">{title}</h3>
                                    <p className="skill-category__desc">{description}</p>
                                </div>
                                <span className="skill-category__count" aria-label={`${total} skills`}>
                                    {String(total).padStart(2, "0")}
                                </span>
                            </header>

                            {items.length > 0 && (
                            <ul className="skill-chips">
                                {items.map((key) => {
                                    const { Icon: TechIcon, name, color, href } = tech[key];
                                    return (
                                        <li key={key}>
                                            <a
                                                className="skill-chip"
                                                href={href}
                                                target="_blank"
                                                rel="noreferrer"
                                                style={{ "--chip": color }}
                                            >
                                                <TechIcon className="skill-chip__icon" aria-hidden="true" />
                                                <span>{name}</span>
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                            )}

                            {concepts.length > 0 && (
                                <ul className={`skill-chips skill-chips--concepts${items.length ? "" : " is-solo"}`}>
                                    {concepts.map((c) => (
                                        <li key={c} className="skill-chip skill-chip--concept">
                                            <FiCheck className="skill-chip__check" aria-hidden="true" />
                                            <span>{c}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </motion.article>
                    </div>
                    );
                })}
            </motion.div>

            {/* LOGO MARQUEE */}
            <div className="skills-loop-wrapper">
                <LogoLoop
                    logos={loopLogos}
                    speed={60}
                    direction="left"
                    logoHeight={config.logoHeight}
                    gap={config.gap}
                    hoverSpeed={0}
                    scaleOnHover
                    ariaLabel="Technologies I work with"
                    renderItem={(item) => (
                        <a
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            className="skills-loop__logo"
                            title={item.title}
                            aria-label={item.title}
                        >
                            {item.node}
                        </a>
                    )}
                />
            </div>
        </section>
    );
};
