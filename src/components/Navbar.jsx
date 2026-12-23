"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FiGithub, FiArrowUpRight, FiMenu, FiX } from "react-icons/fi"

import "../styles/Navbar.css"

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#project" },
  { label: "Services", href: "#services" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
]

// Which nav item each page section belongs to (for the scrollspy)
const sectionToLabel = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["milestones", "About"],
  ["project", "Projects"],
  ["services", "Services"],
  ["workflow", "Services"],
  ["faq", "FAQ"],
  ["contact", "Contact"],
]

export default function Navbar() {
  const [activeLabel, setActiveLabel] = useState("Home")
  const [isHidden, setIsHidden] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Scrollspy + hide on scroll down / show on scroll up
  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false

    const update = () => {
      ticking = false
      const y = window.scrollY

      // active section: the last one whose top passed the upper third
      const probe = window.innerHeight * 0.35
      let current = "Home"
      for (const [id, label] of sectionToLabel) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= probe) current = label
      }
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) {
        current = "Contact"
      }
      setActiveLabel((prev) => (prev === current ? prev : current))

      setIsScrolled(y > 20)

      const delta = y - lastY
      if (Math.abs(delta) >= 8) {
        setIsHidden(y > 120 && delta > 0)
        lastY = y
      }
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  // Close the mobile menu on Escape or when switching to desktop width
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false)
    const onResize = () => window.innerWidth >= 992 && setMenuOpen(false)
    window.addEventListener("keydown", onKey)
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("resize", onResize)
    }
  }, [menuOpen])

  const visible = !isHidden || menuOpen
  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`site-nav${isScrolled ? " is-scrolled" : ""}${visible ? "" : " is-hidden"}${menuOpen ? " is-open" : ""}`}
    >
      <nav className="site-nav__bar" aria-label="Main">
        {/* Brand */}
        <a data-scroll-to="#home" role="link" tabIndex={0} className="site-nav__brand" onClick={closeMenu}>
          {/* Favicon artwork (src/app/icon.svg) without its background, on the nav pill style */}
          <span className="site-nav__mark" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand-mark.svg" alt="" width={38} height={38} />
          </span>
          <span className="site-nav__name">
            Rakib<span>.dev</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="site-nav__links">
          {navLinks.map(({ label, href }) => {
            const isActive = activeLabel === label
            return (
              <li key={label}>
                <a
                  data-scroll-to={href} role="link" tabIndex={0}
                  className={`site-nav__link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="site-nav__pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="site-nav__link-text">{label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Actions */}
        <div className="site-nav__actions">
          <a
            href="https://github.com/rakibhosain2302"
            target="_blank"
            rel="noreferrer"
            className="site-nav__icon-btn"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <FiGithub className="gh-icon" aria-hidden="true" />
          </a>
          <a data-scroll-to="#contact" role="link" tabIndex={0} className="site-nav__cta">
            Hire Me <FiArrowUpRight aria-hidden="true" />
          </a>
          <button
            type="button"
            className="site-nav__toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="site-nav__mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul>
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    data-scroll-to={href} role="link" tabIndex={0}
                    className={`site-nav__mobile-link${activeLabel === label ? " is-active" : ""}`}
                    onClick={closeMenu}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a data-scroll-to="#contact" role="link" tabIndex={0} className="site-nav__cta site-nav__cta--block" onClick={closeMenu}>
              Hire Me <FiArrowUpRight aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
