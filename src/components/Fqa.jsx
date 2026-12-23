import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaQuestionCircle } from "react-icons/fa";
import {
    FiPlus, FiMessageCircle, FiMail, FiArrowRight, FiPhone, FiClock,
    FiGrid, FiInfo, FiCode, FiGitPullRequest, FiLifeBuoy,
} from "react-icons/fi";
import AuroraText from "./GradientText/AuroraText";
import "../styles/Fqa.css";

const CONTACT_EMAIL = "rakibhosain.webdev@gmail.com";
const CONTACT_PHONE = "+8801648306577";

const categories = [
    { key: "all", label: "All", Icon: FiGrid },
    { key: "general", label: "General", Icon: FiInfo },
    { key: "technical", label: "Technical", Icon: FiCode },
    { key: "process", label: "Process", Icon: FiGitPullRequest },
    { key: "support", label: "Support", Icon: FiLifeBuoy },
];

/*
 * `a` is plain text (also used for the FAQPage structured data).
 * `proof` optionally links the answer to real work on this page.
 */
const faqData = [
    // ---------- General ----------
    {
        category: "general",
        q: "What services do you offer?",
        a: "End-to-end web development: responsive frontends with React and Next.js, secure Laravel back ends, REST APIs, third-party integrations, deployment and ongoing maintenance. I can take a project from idea to production or support one part of it.",
        proof: { label: "See my services", target: "#services" },
    },
    {
        category: "general",
        q: "Are you available for freelance or remote work?",
        a: "Yes. I'm open to freelance projects as well as remote, onsite or hybrid roles. Share your requirements and timeline, and I'll let you know how I can help.",
    },
    {
        category: "general",
        q: "Can you work on an existing project?",
        a: "Yes. I can fix bugs, improve performance, refactor code or add new features to existing websites and Laravel applications, including large ERP-style systems.",
        proof: { label: "See my ERP work", target: "#project" },
    },

    // ---------- Technical ----------
    {
        category: "technical",
        q: "What technologies do you work with?",
        a: "Frontend: React, Next.js, JavaScript, HTML, CSS, Tailwind CSS and Bootstrap. Backend: PHP and Laravel with REST APIs, Redis, queues and WebSocket. Databases: MySQL and MariaDB. Tools: Git, GitHub, Linux and cPanel.",
        proof: { label: "See my tech stack", target: "#skills" },
    },
    {
        category: "technical",
        q: "Can you integrate local payment gateways?",
        a: "Yes. I integrated the PayStation payment gateway, together with a platform commission system, in the TaxBridge marketplace. Other providers can be integrated through their APIs in the same way.",
        proof: { label: "See TaxBridge", target: "#project" },
    },
    {
        category: "technical",
        q: "Can you build or integrate APIs?",
        a: "Yes. I build RESTful APIs with Laravel, with validation and clear error handling, and integrate third-party APIs to connect your frontend, backend and external services.",
    },
    {
        category: "technical",
        q: "Will my website be responsive and SEO friendly?",
        a: "Yes. Every project is built mobile-first and tested on phones, tablets and desktops. I also follow SEO best practices: semantic HTML, proper meta tags, clean URLs and fast load times.",
    },
    {
        category: "technical",
        q: "Can you turn my Figma design into a website?",
        a: "Yes. I convert Figma and other UI designs into clean, pixel-accurate and fully responsive websites, with smooth, purposeful animations where they help.",
    },

    // ---------- Process ----------
    {
        category: "process",
        q: "How long does a typical project take?",
        a: "It depends on the scope. After understanding your requirements, I share a clear plan with milestones and an estimated delivery date before any work starts, so you always know what comes next.",
    },
    {
        category: "process",
        q: "How do you price a project?",
        a: "Each project is quoted based on its scope, features and timeline. You get a clear quote up front, with no hidden costs.",
    },
    {
        category: "process",
        q: "How will we communicate during the project?",
        a: "Whatever works best for you: email, WhatsApp, Zoom or Google Meet. I share regular progress updates, and all code is tracked in Git and GitHub so every change is reviewable.",
    },

    // ---------- Support ----------
    {
        category: "support",
        q: "Can you deploy and host my application?",
        a: "Yes. I deploy Laravel applications to cPanel or Linux servers using Git, and set up the domain, DNS and server environment.",
    },
    {
        category: "support",
        q: "Do you provide maintenance after delivery?",
        a: "Yes. I offer ongoing maintenance after launch: bug fixes, performance improvements, security updates and new features as your project grows.",
    },
];

/* FAQPage structured data for search engines */
const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
    })),
};

function FAQItem({ item, index, isOpen, onToggle, baseId }) {
    const buttonId = `${baseId}-q-${index}`;
    const panelId = `${baseId}-a-${index}`;

    return (
        <motion.div
            layout="position"
            className={`faq-item${isOpen ? " is-open" : ""}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
            <h3 className="faq-item__heading">
                <button
                    id={buttonId}
                    type="button"
                    className="faq-item__trigger"
                    onClick={onToggle}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                >
                    <span className="faq-item__num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="faq-item__question">{item.q}</span>
                    <span className="faq-item__icon" aria-hidden="true">
                        <FiPlus />
                    </span>
                </button>
            </h3>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        key="panel"
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="faq-item__panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="faq-item__answer">
                            <p>{item.a}</p>
                            {item.proof && (
                                <a
                                    data-scroll-to={item.proof.target}
                                    role="link"
                                    tabIndex={0}
                                    className="faq-item__proof"
                                >
                                    {item.proof.label} <FiArrowRight aria-hidden="true" />
                                </a>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

function FAQ() {
    const [tab, setTab] = useState("all");
    const [openQ, setOpenQ] = useState(faqData[0].q);
    const baseId = useId();

    const visible = tab === "all" ? faqData : faqData.filter((f) => f.category === tab);
    const countFor = (key) =>
        key === "all" ? faqData.length : faqData.filter((f) => f.category === key).length;

    const selectTab = (key) => {
        setTab(key);
        const first = key === "all" ? faqData[0] : faqData.find((f) => f.category === key);
        setOpenQ(first?.q ?? null);
    };

    return (
        <section className="faq-section text-light py-5" aria-labelledby="faq-heading">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
                }}
            />

            <div className="text-center">
                <h2 className="header-title mb-4">
                    <FaQuestionCircle className="me-2 pop-up-icon" size={18} aria-hidden="true" />
                    FAQ
                </h2>
                <h2 id="faq-heading" className="head-text mb-2">
                    Frequently <AuroraText>Asked Questions</AuroraText>
                </h2>
                <p className="faq-intro p-text">
                    Everything you need to know before we start working together.
                </p>
            </div>

            {/* Category tabs */}
            <div className="faq-tabs" role="tablist" aria-label="FAQ categories">
                {categories.map(({ key, label, Icon }) => {
                    const active = tab === key;
                    return (
                        <button
                            key={key}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            className={`faq-tab${active ? " is-active" : ""}`}
                            onClick={() => selectTab(key)}
                        >
                            {active && (
                                <motion.span
                                    layoutId="faq-tab-pill"
                                    className="faq-tab__pill"
                                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                />
                            )}
                            <Icon className="faq-tab__icon" aria-hidden="true" />
                            <span>{label}</span>
                            <span className="faq-tab__count">{countFor(key)}</span>
                        </button>
                    );
                })}
            </div>

            <div className="row g-4 align-items-start">
                {/* Questions */}
                <div className="col-12 col-lg-8">
                    <div className="faq-list">
                        <AnimatePresence mode="popLayout" initial={false}>
                            {visible.map((item, index) => (
                                <FAQItem
                                    key={item.q}
                                    item={item}
                                    index={index}
                                    baseId={baseId}
                                    isOpen={openQ === item.q}
                                    onToggle={() => setOpenQ(openQ === item.q ? null : item.q)}
                                />
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Help card */}
                <div className="col-12 col-lg-4">
                    <aside className="faq-help">
                        <span className="faq-help__icon">
                            <FiMessageCircle aria-hidden="true" />
                        </span>
                        <h3 className="faq-help__title">Still have questions?</h3>
                        <p className="faq-help__text">
                            Can&apos;t find the answer you&apos;re looking for? Send me a message and
                            let&apos;s talk about your project.
                        </p>

                        <ul className="faq-help__status">
                            <li>
                                <span className="faq-help__dot" aria-hidden="true" />
                                Available for new projects
                            </li>
                            <li>
                                <FiClock aria-hidden="true" />
                                Usually replies within 24 hours
                            </li>
                        </ul>

                        <a data-scroll-to="#contact" role="link" tabIndex={0} className="faq-help__btn faq-help__btn--primary">
                            Get in Touch <FiArrowRight aria-hidden="true" />
                        </a>
                        <div className="faq-help__row">
                            <a href={`mailto:${CONTACT_EMAIL}`} className="faq-help__btn faq-help__btn--ghost">
                                <FiMail className="mail-icon" aria-hidden="true" /> Email
                            </a>
                            <a href={`tel:${CONTACT_PHONE}`} className="faq-help__btn faq-help__btn--ghost">
                                <FiPhone aria-hidden="true" /> Call
                            </a>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}

export default FAQ;
