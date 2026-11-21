"use client"

import { useEffect, useState } from "react"

import { Dock, DockIcon } from "./Dock/dock"
import { FaGithub, FaHome } from "react-icons/fa"
import { SiWikimediafoundation } from "react-icons/si"
import { PiToolboxFill } from "react-icons/pi"
import { IoIosMailUnread } from "react-icons/io"

import "../styles/dock.css"

// Which dock item each page section belongs to (for the scrollspy)
const sectionToLabel = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "About"],
  ["milestones", "About"],
  ["project", "Project"],
  ["services", "Project"],
  ["workflow", "Project"],
  ["faq", "Project"],
  ["contact", "Contact"],
]

export default function MyDock() {
  const [isNavbarVisible, setIsNavbarVisible] = useState(true)
  const [activeLabel, setActiveLabel] = useState("Home")

  // Scrollspy: highlight the dock item for the section under the viewport's upper third
  useEffect(() => {
    let ticking = false

    const update = () => {
      ticking = false
      const probe = window.innerHeight * 0.35
      let current = "Home"
      for (const [id, label] of sectionToLabel) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= probe) current = label
      }
      // reached the very bottom → contact/footer
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = "Contact"
      }
      setActiveLabel((prev) => (prev === current ? prev : current))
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

  useEffect(() => {
    let lastScrollY = window.scrollY
    const scrollThreshold = 8

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollDelta = currentScrollY - lastScrollY

      // ছোট scroll ignore
      if (Math.abs(scrollDelta) < scrollThreshold) {
        return
      }

      // Top এ থাকলে always show
      if (currentScrollY <= 10) {
        setIsNavbarVisible(true)
      }

      // Down Scroll = Hide
      else if (scrollDelta > 0) {
        setIsNavbarVisible(false)
      }

      // Up Scroll = Show
      else {
        setIsNavbarVisible(true)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
      <Dock
        className={`dock-container ${
          isNavbarVisible ? "dock-visible" : "dock-hidden"
        }`}
        activeLabel={activeLabel}
        iconSize={40}
        iconMagnification={70}
        iconDistance={120}
        direction="middle"
      >
        <a href="#home" className="hire-me">
          Rakib.dev
        </a>

        <DockIcon label="Home" className="dock-icon" href="#home">
          <FaHome size={20} loading="lazy"/>
        </DockIcon>

        <DockIcon label="About" className="dock-icon" href="#about">
          <SiWikimediafoundation size={20} loading="lazy"/>
        </DockIcon>

        <DockIcon label="Project" className="dock-icon" href="#project">
          <PiToolboxFill size={20} loading="lazy"/>
        </DockIcon>

        <DockIcon label="Github" className="dock-icon" href="https://github.com/rakibhosain2302" target="_blank">
          <FaGithub size={20} loading="lazy"/>
        </DockIcon>

        <DockIcon label="Contact" className="dock-icon" href="#contact">
          <IoIosMailUnread size={20} loading="lazy"/>
        </DockIcon>
      </Dock>
    </div>
  )
}