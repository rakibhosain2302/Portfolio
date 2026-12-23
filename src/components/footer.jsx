import { FaInnosoft } from "react-icons/fa";
import { FiLinkedin, FiGithub, FiMail, FiFacebook, FiPhone, FiMapPin, FiArrowRight } from "react-icons/fi";
import AuroraText from "./GradientText/AuroraText";
import { services } from "../data/portfolioData";

import "../styles/Footer.css";

const EMAIL = "rakibhosain.webdev@gmail.com";

// Add the real profile URL to show a network; entries without one are hidden.
const socialLinks = [
    { Icon: FiGithub, href: "https://github.com/rakibhosain2302", label: "GitHub" },
    { Icon: FiLinkedin, href: "", label: "LinkedIn" },
    { Icon: FiFacebook, href: "", label: "Facebook" },
    { Icon: FiMail, href: `mailto:${EMAIL}`, label: "Email" },
].filter((s) => s.href);

// Per-brand icon animations (see globals.css)
const SOCIAL_ICON_CLASS = { GitHub: "gh-icon", LinkedIn: "li-icon", Email: "mail-icon" };


const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#milestones" },
    { label: "Projects", href: "#project" },
    { label: "Services", href: "#services" },
    { label: "Workflow", href: "#workflow" },
    { label: "FAQ", href: "#faq" },
];

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="site-footer text-light">
            {/* CTA band */}
            <div className="footer-cta">
                <h2 className="header-title mb-4">
                    <FaInnosoft className="me-2 pop-up-icon" size={18} aria-hidden="true" />
                    Build With Me
                </h2>
                <h2 className="head-text footer-cta__title">
                    Have a <AuroraText>Project in Mind?</AuroraText>
                </h2>
                <p className="footer-cta__text p-text">
                    I build responsive, scalable and user-friendly web applications with React,
                    Next.js and Laravel. Let&apos;s turn your idea into a powerful digital experience.
                </p>
                <div className="footer-cta__actions">
                    <a data-scroll-to="#contact" role="link" tabIndex={0} className="footer-btn footer-btn--primary">
                        Start a Project <FiArrowRight aria-hidden="true" />
                    </a>
                    <a href={`mailto:${EMAIL}`} className="footer-btn footer-btn--ghost">
                        <FiMail className="mail-icon" aria-hidden="true" /> Email Me
                    </a>
                </div>
            </div>

            {/* Main footer */}
            <div className="footer-main">
                <div className="row g-4 g-lg-5">
                    {/* Brand */}
                    <div className="col-12 col-lg-4">
                        <a data-scroll-to="#home" role="link" tabIndex={0} className="footer-brand">
                            {/* Same mark as the navbar (public/brand-mark.svg) */}
                            <span className="footer-brand__mark" aria-hidden="true">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src="/brand-mark.svg" alt="" width={52} height={52} />
                            </span>
                            <span>
                                <span className="footer-brand__name">Rakib Hosain</span>
                                <span className="footer-brand__role">Full Stack Developer</span>
                            </span>
                        </a>
                        <p className="footer-about">
                            Building fast, secure and scalable web applications with clean code and
                            thoughtful design.
                        </p>
                        <ul className="footer-social" aria-label="Social links">
                            {socialLinks.map(({ Icon, href, label }) => (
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

                    {/* Quick links */}
                    <nav className="col-6 col-md-4 col-lg-2" aria-label="Footer">
                        <h3 className="footer-heading">Quick Links</h3>
                        <ul className="footer-links">
                            {quickLinks.map(({ label, href }) => (
                                <li key={label}>
                                    <a data-scroll-to={href} role="link" tabIndex={0} className="footer-link">{label}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Services */}
                    <div className="col-6 col-md-4 col-lg-3">
                        <h3 className="footer-heading">Services</h3>
                        <ul className="footer-links">
                            {services.map((s) => (
                                <li key={s.id}>
                                    <a data-scroll-to="#services" role="link" tabIndex={0} className="footer-link">{s.title}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="col-12 col-md-4 col-lg-3">
                        <h3 className="footer-heading">Contact</h3>
                        <ul className="footer-contact">
                            <li>
                                <FiMail className="mail-icon" aria-hidden="true" />
                                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                            </li>
                            <li>
                                <FiPhone aria-hidden="true" />
                                <a href="tel:+8801648306577">+88 01648306577</a>
                            </li>
                            <li>
                                <FiMapPin aria-hidden="true" />
                                <span>Dhaka, Bangladesh</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="footer-bottom">
                <p>&copy; {currentYear} Rakib Hosain. All rights reserved.</p>
                <p className="footer-bottom__built">Designed &amp; built with Next.js</p>
            </div>
        </footer>
    );
};
