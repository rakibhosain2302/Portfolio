import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import AuroraText from "./GradientText/AuroraText";
import ProjectBanner from "./ProjectBanner";
import { SiGooglecloudcomposer } from "react-icons/si";
import {
    SiHtml5, SiCss, SiBootstrap, SiJavascript, SiJquery,
    SiReact, SiLaravel, SiMysql, SiPhp, SiMariadb, SiCpanel, SiGit,
} from "react-icons/si";
import { TbApi, TbPlugConnected, TbCreditCard } from "react-icons/tb";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight, FiCode, FiLayers, FiMonitor, FiGrid, FiStar, FiClock, FiLock, FiBriefcase, FiUser } from "react-icons/fi";

// Import images
import AytorImg from "../assets/Project/Aytor.webp";
import JikerAppImg from "../assets/Project/Jiker-app.webp";
import RestaurantImg from "../assets/Project/Restaurant.webp";
import CompanyImg from "../assets/Project/Company.webp";
import ClockImg from "../assets/Project/Clock.webp";
import CalculatorImg from "../assets/Project/Calculator.webp";

import "../styles/Project.css";

const categories = [
    { key: "all", label: "All", Icon: FiGrid },
    { key: "frontend", label: "Front-End", Icon: FiMonitor },
    { key: "fullstack", label: "Full Stack", Icon: FiLayers },
    { key: "static", label: "Static", Icon: FiCode },
];

const categoryLabel = {
    frontend: "Front-End",
    fullstack: "Full Stack",
    static: "Static",
};

// Brand icon + colour for each tech tag
const techMeta = {
    HTML: { Icon: SiHtml5, color: "#E34F26" },
    CSS: { Icon: SiCss, color: "#1572B6" },
    Bootstrap: { Icon: SiBootstrap, color: "#7952B3" },
    JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
    jQuery: { Icon: SiJquery, color: "#0769AD" },
    React: { Icon: SiReact, color: "#61DAFB" },
    Laravel: { Icon: SiLaravel, color: "#FF2D20" },
    MySQL: { Icon: SiMysql, color: "#4479A1" },
    "REST API": { Icon: TbApi, color: "#a5b4fc" },
    PHP: { Icon: SiPhp, color: "#777BB4" },
    MariaDB: { Icon: SiMariadb, color: "#C49A6C" },
    WebSocket: { Icon: TbPlugConnected, color: "#a5b4fc" },
    PayStation: { Icon: TbCreditCard, color: "#34d399" },
    cPanel: { Icon: SiCpanel, color: "#FF6C2C" },
    Git: { Icon: SiGit, color: "#F05032" },
};

// Status shown on the preview and in the footer when there is no link
const statusMeta = {
    live: { label: "Live in Production", tone: "live", Icon: FiArrowUpRight },
    private: { label: "Private Client Project", tone: "private", Icon: FiLock },
    deploying: { label: "Deployment in Progress", tone: "building", Icon: FiClock },
    building: { label: "In Development", tone: "building", Icon: FiClock },
};

// `featured` is shown as the large card on the "All" tab.
// Projects without an `image` show a preview with their `status`
// (default "building"). `org` is the company, or "Personal Project".
const projects = [
    {
        category: "fullstack",
        org: "Notore IT Ltd.",
        featured: true,
        status: "live",
        liveLink: "https://tax.prachurja.com",
        banner: "taxbridge",
        title: "TaxBridge — Taxpayer–Lawyer Marketplace",
        tags: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap", "WebSocket", "PayStation", "Git", "cPanel"],
        desc: "A Laravel marketplace connecting taxpayers with lawyers and Income Tax Practitioners. I built lawyer and taxpayer management, customer and lawyer workflows, a 10% platform commission system and PayStation payment gateway integration.",
        highlights: ["Lawyer & taxpayer workflows", "10% platform commission", "PayStation payment gateway"],
    },
    {
        category: "fullstack",
        org: "Notore IT Ltd.",
        status: "live",
        liveLink: "https://agranimanpower.com",
        banner: "agrani",
        title: "Travel Agency ERP",
        tags: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap", "Git", "cPanel"],
        desc: "An ERP for managing travel agency operations. I developed the Accounts and HRM modules.",
    },
    {
        category: "fullstack",
        org: "Notore IT Ltd.",
        status: "private",
        banner: "garments",
        title: "Garments ERP",
        tags: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap", "Git", "cPanel"],
        desc: "An ERP for a garments manufacturing business. I developed the Accounts, HRM, Inventory and Merchandising modules.",
    },
    {
        category: "fullstack",
        org: "Personal Project",
        status: "deploying",
        banner: "picofast",
        title: "Picofast Courier — Courier & Logistics Platform",
        tags: ["Laravel", "PHP", "MySQL", "MariaDB", "Git", "cPanel"],
        desc: "A courier and logistics management system built from concept: I designed the MySQL/MariaDB database, developed the backend and deploy it to a cPanel server through Git. Production setup (server, DNS, hosting) is in progress.",
    },
    {
        category: "frontend",
        gitlink: "https://github.com/rakibhosain2302/Ziker-App",
        liveLink: "https://ziker-app.netlify.app/",
        image: JikerAppImg,
        banner: "ziker",
        title: "Ziker App",
        tags: ["React", "CSS", "Bootstrap"],
        desc: "An Islamic Tasbih & Zikr counter built with React that helps users perform daily zikr, track progress and rotate duas through a calm, distraction-free UI.",
    },
    {
        category: "frontend",
        gitlink: "https://github.com/rakibhosain2302/RWD-Project-2024",
        liveLink: "https://rakibhosain2302.github.io/RWD-Project-2024/",
        image: AytorImg,
        banner: "aytor",
        title: "Aytor E-Commerce",
        tags: ["HTML", "CSS", "Bootstrap", "JavaScript", "jQuery"],
        desc: "A responsive e-commerce storefront for electronics, fashion and daily essentials, designed around clear product discovery and a smooth shopping experience.",
        highlights: ["Multi-category storefront", "Fully responsive layout", "Interactive jQuery UI"],
    },
    {
        category: "frontend",
        gitlink: "https://github.com/rakibhosain2302/Restaurant_Web_Design",
        liveLink: "https://rakibhosain2302.github.io/Restaurant_Web_Design/",
        image: RestaurantImg,
        banner: "restaurant",
        title: "Restaurant Web Design",
        tags: ["HTML", "CSS", "Bootstrap", "JavaScript", "jQuery"],
        desc: "A sleek, responsive restaurant website that showcases menus, ambiance and services with rich visuals and easy navigation to drive customer engagement.",
    },
    {
        category: "frontend",
        gitlink: "https://github.com/rakibhosain2302/Modern-Corporate-Agency-Design",
        liveLink: "https://rakibhosain2302.github.io/Modern-Corporate-Agency-Design/",
        image: CompanyImg,
        banner: "bizzency",
        title: "Bizzency — Corporate Agency",
        tags: ["HTML", "CSS", "Bootstrap"],
        desc: "A modern corporate agency template with bold branding, clear navigation and focused service highlights that build client trust.",
    },
    {
        category: "static",
        gitlink: "https://github.com/rakibhosain2302/Analog_and_Digital_Clock",
        liveLink: "https://rakibhosain2302.github.io/Analog_and_Digital_Clock/",
        image: ClockImg,
        banner: "clock",
        title: "Analog & Digital Clock",
        tags: ["HTML", "CSS", "JavaScript"],
        desc: "A responsive clock that displays real-time updates in both a classic analog face and a modern digital format.",
    },
    {
        category: "static",
        gitlink: "https://github.com/rakibhosain2302/JS-Simple-Calculators",
        liveLink: "https://rakibhosain2302.github.io/JS-Simple-Calculators/",
        image: CalculatorImg,
        banner: "calculator",
        title: "Scientific Calculator",
        tags: ["HTML", "CSS", "JavaScript"],
        desc: "A scientific calculator supporting trigonometry, logarithms, factorials, powers and real-time expression evaluation.",
    },
    {
        category: "fullstack",
        org: "Personal Project",
        banner: "blog",
        title: "Blog Management System",
        tags: ["Laravel", "JavaScript", "MySQL", "CSS"],
        desc: "A full-stack Laravel application for creating, organizing and publishing blog content.",
    },
    {
        category: "fullstack",
        org: "Personal Project",
        banner: "invoice",
        title: "Invoice Management System",
        tags: ["Laravel", "JavaScript", "MySQL", "CSS"],
        desc: "A full-stack Laravel application for creating, tracking and managing invoices.",
    },
    {
        category: "fullstack",
        org: "Personal Project",
        banner: "smartorder",
        title: "Smart Product Ordering & Verification System",
        tags: ["Laravel", "React", "MySQL", "REST API"],
        desc: "A Laravel and React application with a RESTful API for placing and verifying product orders.",
    },
];

const hostOf = (url) => {
    try {
        return new URL(url).host;
    } catch {
        return "";
    }
};

const TechTags = ({ tags }) => (
    <ul className="work-card__tags" aria-label="Technologies used">
        {tags.map((tag) => {
            const meta = techMeta[tag];
            return (
                <li key={tag}>
                    {meta && <meta.Icon style={{ color: meta.color }} aria-hidden="true" />}
                    {tag}
                </li>
            );
        })}
    </ul>
);

const ProjectLinks = ({ project }) => (
    <div className="work-card__footer">
        {!project.liveLink && !project.gitlink && (() => {
            const { label, Icon } = statusMeta[project.status] || statusMeta.building;
            return (
                <span className="work-btn work-btn--muted">
                    <Icon aria-hidden="true" /> {label}
                </span>
            );
        })()}
        {project.liveLink && (
            <a className="work-btn work-btn--primary" href={project.liveLink} target="_blank" rel="noreferrer">
                Live Demo <FiArrowUpRight aria-hidden="true" />
            </a>
        )}
        {project.gitlink && (
            <a className="work-btn work-btn--ghost" href={project.gitlink} target="_blank" rel="noreferrer">
                <FaGithub className="gh-icon" aria-hidden="true" /> Source Code
            </a>
        )}
    </div>
);

/* Screenshot inside a minimal browser window */
const BrowserFrame = ({ project, sizes, priority = false }) => (
    <div className="work-frame">
        <div className="work-frame__bar" aria-hidden="true">
            <span className="work-frame__dots">
                <i /><i /><i />
            </span>
            <span className="work-frame__url">
                {project.liveLink
                    ? hostOf(project.liveLink)
                    : project.status === "private"
                        ? "private · client project"
                        : "coming soon"}
            </span>
        </div>
        <div className="work-frame__screen">
            {project.banner && project.image ? (
                <ProjectBanner name={project.banner} image={project.image} title={project.title} />
            ) : project.image ? (
                <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes={sizes}
                    priority={priority}
                    className="work-card__img"
                />
            ) : project.banner ? (
                <>
                    <ProjectBanner name={project.banner} />
                    {project.status === "live" && (
                        <span className="work-frame__live">
                            <span className="work-frame__live-dot" aria-hidden="true" />
                            Live
                        </span>
                    )}
                    {(!project.status || project.status === "building") && (
                        <span className="work-frame__live is-deploying">
                            <span className="work-frame__live-dot" aria-hidden="true" />
                            In Development
                        </span>
                    )}
                    {project.status === "deploying" && (
                        <span className="work-frame__live is-deploying">
                            <span className="work-frame__live-dot" aria-hidden="true" />
                            Deploying
                        </span>
                    )}
                    {project.status === "private" && (
                        <span className="work-frame__live is-private">
                            <FiLock aria-hidden="true" />
                            Private
                        </span>
                    )}
                </>
            ) : (
                <div className="work-card__placeholder">
                    <span className="work-card__placeholder-icon" aria-hidden="true">
                        <FiLayers />
                    </span>
                    <span className="work-card__placeholder-title">{project.title}</span>
                    {(() => {
                        const { label, tone } = statusMeta[project.status] || statusMeta.building;
                        return (
                            <span className={`work-card__placeholder-status is-${tone}`}>
                                <span className="work-building__pulse" aria-hidden="true" />
                                {label}
                            </span>
                        );
                    })()}
                </div>
            )}
            {project.liveLink && (
                <a
                    className="work-card__overlay"
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open live preview of ${project.title}`}
                >
                    <span className="work-card__overlay-btn">
                        View Live <FiArrowUpRight aria-hidden="true" />
                    </span>
                </a>
            )}
        </div>
    </div>
);

const ProjectCard = ({ project }) => (
    <article className="work-card">
        <div className="work-card__media">
            <BrowserFrame
                project={project}
                sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw"
            />
        </div>

        <div className="work-card__body">
            <div className="work-card__meta">
                <span className="work-card__category">{categoryLabel[project.category]}</span>
                {project.org && (
                    <span className="work-card__org">
                        {project.org === "Personal Project" ? (
                            <FiUser aria-hidden="true" />
                        ) : (
                            <FiBriefcase aria-hidden="true" />
                        )}
                        {project.org}
                    </span>
                )}
            </div>
            <h3 className="work-card__title">{project.title}</h3>
            <p className="work-card__desc">{project.desc}</p>
            <TechTags tags={project.tags} />
            <ProjectLinks project={project} />
        </div>
    </article>
);

const FeaturedCard = ({ project }) => (
    <article className="work-featured">
        <div className="work-featured__media">
            <BrowserFrame project={project} sizes="(max-width: 991px) 100vw, 55vw" />
        </div>

        <div className="work-featured__body">
            <span className="work-featured__badge">
                <FiStar aria-hidden="true" /> Featured Project
            </span>
            {project.org && (
                <span className="work-card__org work-featured__org">
                    <FiBriefcase aria-hidden="true" /> {project.org}
                </span>
            )}
            <h3 className="work-featured__title">{project.title}</h3>
            <p className="work-featured__desc">{project.desc}</p>

            {project.highlights && (
                <ul className="work-featured__highlights">
                    {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                    ))}
                </ul>
            )}

            <TechTags tags={project.tags} />
            <ProjectLinks project={project} />
        </div>
    </article>
);

const ease = [0.22, 1, 0.36, 1];

const FeaturedProjects = () => {
    const [activeTab, setActiveTab] = useState("all");

    const inTab = (p) => activeTab === "all" || p.category === activeTab;
    const visible = projects.filter(inTab);

    const featured = activeTab === "all" ? visible.find((p) => p.featured) : null;
    const grid = featured ? visible.filter((p) => p !== featured) : visible;

    const countFor = (key) =>
        key === "all" ? projects.length : projects.filter((p) => p.category === key).length;

    return (
        <section className="container text-light py-5 work-section" aria-labelledby="work-heading">
            <div className="text-center">
                <h2 className="header-title mb-4">
                    <SiGooglecloudcomposer className="me-2 pop-up-icon" size={18} aria-hidden="true" />
                    Recent Work
                </h2>
                <h2 id="work-heading" className="head-text mb-3">
                    Project <AuroraText>Showcase</AuroraText>
                </h2>
                <p className="work-intro p-text">
                    A selection of projects that reflect how I approach real problems &mdash; clean code,
                    thoughtful design and attention to detail in every build.
                </p>
            </div>

            {/* Filter */}
            <div className="work-filter" role="tablist" aria-label="Project categories">
                {categories.map(({ key, label, Icon }) => {
                    const isActive = activeTab === key;
                    return (
                        <button
                            key={key}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            className={`work-filter__btn${isActive ? " is-active" : ""}`}
                            onClick={() => setActiveTab(key)}
                        >
                            {isActive && (
                                <motion.span
                                    layoutId="work-filter-indicator"
                                    className="work-filter__indicator"
                                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                />
                            )}
                            <Icon className="work-filter__icon" aria-hidden="true" />
                            <span>{label}</span>
                            <span className="work-filter__count">{countFor(key)}</span>
                        </button>
                    );
                })}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    role="tabpanel"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35, ease }}
                >
                    {featured && <FeaturedCard project={featured} />}

                    {grid.length > 0 && (
                        <div className="row g-4">
                            {grid.map((project, idx) => (
                                <motion.div
                                    className="col-12 col-md-6 col-lg-4"
                                    key={project.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: idx * 0.08, ease }}
                                >
                                    <ProjectCard project={project} />
                                </motion.div>
                            ))}
                        </div>
                    )}

                </motion.div>
            </AnimatePresence>

            <div className="text-center mt-5">
                <a
                    className="work-more"
                    href="https://github.com/rakibhosain2302"
                    target="_blank"
                    rel="noreferrer"
                >
                    <FaGithub className="gh-icon" aria-hidden="true" />
                    More projects on GitHub
                    <FiArrowUpRight aria-hidden="true" />
                </a>
            </div>
        </section>
    );
};

export default FeaturedProjects;
