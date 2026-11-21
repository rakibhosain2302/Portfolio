import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Row, Nav } from "react-bootstrap";
import AuroraText from "./GradientText/AuroraText";
import { SiGooglecloudcomposer } from "react-icons/si";
import { HiOutlineDesktopComputer } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import { FaExternalLinkAlt } from "react-icons/fa";


// Import images
import AytorImg from "../assets/Project/Aytor.webp";
import JikerAppImg from "../assets/Project/Jiker-app.webp";
import RestaurantImg from "../assets/Project/Restaurant.webp";
import CompanyImg from "../assets/Project/Company.webp";
import ClockImg from "../assets/Project/Clock.webp";
import CalculatorImg from "../assets/Project/Calculator.webp";

import "../styles/Project.css";


const projectsData = {
    frontend: [
        { gitlink: "https://github.com/rakibhosain2302/RWD-Project-2024", liveLink: "https://rakibhosain2302.github.io/RWD-Project-2024/", image: AytorImg, title: "Aytor E-Commerce", tags: ["HTML", "CSS", "Bootstrap", "JavaScript", "jQuery"], desc: "Aytor E‑Commerce is a shopping platform offering electronics, fashion, and daily essentials. It focuses on quality products, fast delivery, and customer satisfaction for a convenient and affordable experience." },
        { gitlink: "https://github.com/rakibhosain2302/Ziker-App", liveLink: "https://ziker-app.netlify.app/", image: JikerAppImg, title: "Ziker-App", tags: ["React", "CSS", "Bootstrap"], desc: "Ziker-App is a modern Islamic Tasbih & Zikr Counter application built with React. It helps users perform daily zikr, track progress, rotate duas, and maintain consistency with a clean and calming UI." },
        { gitlink: "https://github.com/rakibhosain2302/Restaurant_Web_Design", liveLink: "https://rakibhosain2302.github.io/Restaurant_Web_Design/", image: RestaurantImg, title: "Restaurant Web Design", tags: ["HTML", "CSS", "Bootstrap", "JavaScript", "jQuery"], desc: "Restaurant Web Design is a sleek, responsive layout that showcases menus, ambiance, and services with attractive visuals and easy navigation to boost customer engagement." },
        { gitlink: "https://github.com/rakibhosain2302/Modern-Corporate-Agency-Design", liveLink: "https://rakibhosain2302.github.io/Modern-Corporate-Agency-Design/", image: CompanyImg, title: "Modern Corporate Agency Design", tags: ["HTML", "CSS", "Bootstrap"], desc: "Bizzency is a corporate agency template with a modern homepage, clear navigation, and a professional design. It emphasizes success, ambition, and client trust through bold branding, service highlights, and engaging visuals." },
    ],
    fullstack: [
        { title: "Blog Managment System", tags: ["Laravel", "JavaScript", "MySQL", "CSS"], desc: "Demo full stack project" },
        { title: "Invoice Managment System", tags: ["Laravel", "JavaScript", "MySQL", "CSS"], desc: "Demo full stack project" },
        { title: "Smart Product Ordering & Verification System", tags: ["Laravel", "React.js", "MySQL", "CSS", "RestFul-API"], desc: "Demo full stack project" },


    ],
    static: [
        { gitlink: "https://github.com/rakibhosain2302/Analog_and_Digital_Clock", liveLink: "https://rakibhosain2302.github.io/Analog_and_Digital_Clock/", image: ClockImg, title: "Analog & Digital Clock", tags: ["HTML", "CSS", "JavaScript"], desc: "A simple and responsive Analog & Digital Clock built using HTML, CSS, and JavaScript, displaying real-time updates with both classic analog design and modern digital format." },
        { gitlink: "https://github.com/rakibhosain2302/JS-Simple-Calculators", liveLink: "https://rakibhosain2302.github.io/JS-Simple-Calculators/", image: CalculatorImg, title: "Simple Scientific Calculator", tags: ["HTML", "CSS", "JavaScript"], desc: "A modern and responsive Scientific Calculator developed using HTML, CSS, and JavaScript, supporting advanced mathematical operations such as trigonometric functions, logarithms, factorials, powers, and real-time expression evaluation with an intuitive user interface." },

    ],
};

const ProjectCard = ({ project }) => (
    <div className="mb-5 project-card">
        <div className="custom-card">
            <div className="image-card" data-desc={project.desc}>
                {project.image ? (
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="project-img"
                    />
                ) : (
                    <div className="project-img project-img-placeholder">
                        <span>{project.title}</span>
                    </div>
                )}
            </div>

            <div className="fw-bold text-start mt-3"><a href={project.liveLink || undefined} target="_blank" rel="noreferrer" className="project-name">{project.title}</a></div>
            <div className="d-flex align-items-center mt-2 tech-Section">
                <div className="tech-icon">
                    <HiOutlineDesktopComputer className="me-1 icons" />
                </div>

                <div className="tech-tags">
                    {project.tags.map((tag, idx) => (
                        <span key={idx} className="tech-badge">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>


            {project.gitlink || project.liveLink ? (
                <div className="link-section mt-3 d-flex gap-2">
                    {project.gitlink && (
                        <div className="flex-fill">
                            <a className="link-button" href={project.gitlink} target="_blank" rel="noreferrer">
                                <FaGithub className="me-2" size={25} loading="lazy" />
                                Github
                            </a>
                        </div>
                    )}
                    {project.liveLink && (
                        <div className="flex-fill">
                            <a className="link-button" href={project.liveLink} target="_blank" rel="noreferrer">
                                <FaExternalLinkAlt className="me-2" size={18} loading="lazy" />
                                Live
                            </a>
                        </div>
                    )}
                </div>
            ) : (
                <div className="link-section mt-3">
                    <span className="link-button link-button--muted">Coming Soon</span>
                </div>
            )}


        </div>
    </div>
);

const FeaturedProjects = () => {
    const [activeTab, setActiveTab] = useState("frontend");

    return (
        <div className="container text-light text-center py-5">
            <h1 className="header-title mb-4"><SiGooglecloudcomposer className="me-2 pop-up-icon" size={18} loading="lazy" />Recent Work</h1>
            <h1 className="text-center head-text mb-3">Project <AuroraText>Showcase</AuroraText></h1>
            <p className="text-center p mb-4 p-text">
                Passionate about exploring new technologies. Every project is a unique challenge that helps me push boundaries and grow as a developer.
            </p>

            <Nav variant="pills" className="nv-pill mb-5">
                <Nav.Item>
                    <Nav.Link active={activeTab === "frontend"} onClick={() => setActiveTab("frontend")}>Front-End</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link active={activeTab === "fullstack"} onClick={() => setActiveTab("fullstack")}>Full Stack</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link active={activeTab === "static"} onClick={() => setActiveTab("static")}>Static</Nav.Link>
                </Nav.Item>
            </Nav>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                    <Row>
                        {projectsData[activeTab].map((project, idx) => (
                            <motion.div
                                className="col-md-12 col-lg-4 col-12 project-pad"
                                key={project.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <ProjectCard project={project} />
                            </motion.div>
                        ))}
                    </Row>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default FeaturedProjects;
