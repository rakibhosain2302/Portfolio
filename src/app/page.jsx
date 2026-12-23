"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import DotGrid from "../components/Dotgrid/DotGrid.jsx";
import Navbar from "../components/Navbar.jsx";
import ScrollProgressBar from "../components/ScrollProgressBar.jsx";
import Reveal from "../components/Reveal.jsx";
import SmoothScroll from "../components/SmoothScroll.jsx";
import SmartEffects from "../components/SmartEffects.jsx";
import CursorBubbles from "../components/CursorBubbles.jsx";
import BackToTop from "../components/BackToTop.jsx";
import Terminal from "../components/Terminal.jsx";
import { MotionConfig } from "framer-motion";
import "../styles/globals.css";
import "../styles/DotGrid.css";
import "../styles/Hero.css";
import "../styles/About.css";
import "../styles/Responsive/desktop.css";
import "../styles/Responsive/tablet.css";
import "../styles/Responsive/large-mobile.css";
import "../styles/Responsive/small-mobile.css";

const Hero = dynamic(() => import("../components/Hero.jsx"));
const About = dynamic(() =>
  import("../components/About.jsx").then((mod) => mod.About)
);
const MySkill = dynamic(() =>
  import("../components/MySkills.jsx").then((mod) => mod.MySkill)
);
const Milestones = dynamic(() =>
  import("../components/Milestones.jsx").then((mod) => mod.Milestones)
);
const Project = dynamic(() => import("../components/Project.jsx"));
const Services = dynamic(() =>
  import("../components/Services.jsx").then((mod) => mod.Services)
);
const Plan = dynamic(() => import("../components/Plan.jsx"));
const FAQ = dynamic(() => import("../components/Fqa.jsx"));
const Contact = dynamic(() => import("../components/Contact.jsx"));
const Footer = dynamic(() =>
  import("../components/footer.jsx").then((mod) => mod.Footer)
);

const LoadingFallback = () => <div className="section-fallback" aria-hidden="true" />;

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
    <div
      className="app position-relative"
      style={{ width: "100%", minHeight: "100vh" }}
    >
      {/* DotGrid Background */}
      <DotGrid
        dotSize={5}
        gap={15}
        baseColor="#2F293A"
        activeColor="#5227FF"
        proximity={120}
        shockRadius={250}
        shockStrength={5}
        resistance={750}
        returnDuration={1.5}
        className="dotgrid-bg"
      />

      <div className="overlay-layer"></div>

      <SmoothScroll />
      <SmartEffects />
      <CursorBubbles />

      {/* Foreground Content */}
      <div className="position-relative content-layer container">
        <Navbar />

        {/* Hero runs its own entrance animation */}
        <Suspense fallback={<LoadingFallback />}>
          <Hero />
        </Suspense>

        {/* About runs its own staggered entrance */}
        <div id="about">
          <Suspense fallback={<LoadingFallback />}>
            <About />
          </Suspense>
        </div>

        <Reveal id="skills">
          <Suspense fallback={<LoadingFallback />}>
            <MySkill />
          </Suspense>
        </Reveal>

        <Reveal id="milestones">
          <Suspense fallback={<LoadingFallback />}>
            <Milestones />
          </Suspense>
        </Reveal>

        <Reveal id="project">
          <Suspense fallback={<LoadingFallback />}>
            <Project />
          </Suspense>
        </Reveal>

        <Reveal>
          <Suspense fallback={<LoadingFallback />}>
            <Services />
          </Suspense>
        </Reveal>

        <Reveal id="workflow">
          <Suspense fallback={<LoadingFallback />}>
            <Plan />
          </Suspense>
        </Reveal>

        <Reveal id="faq">
          <Suspense fallback={<LoadingFallback />}>
            <FAQ />
          </Suspense>
        </Reveal>

        <Reveal id="contact">
          <Suspense fallback={<LoadingFallback />}>
            <Contact />
          </Suspense>
        </Reveal>

        <Reveal>
          <Suspense fallback={<LoadingFallback />}>
            <Footer />
          </Suspense>
        </Reveal>

        <ScrollProgressBar />
        <BackToTop />
        <Terminal />
      </div>
    </div>
    </MotionConfig>
  );
}
