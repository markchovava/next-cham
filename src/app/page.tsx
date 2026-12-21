"use client";

import { useEffect, useState } from "react";
import { FiArrowUpRight, FiArrowRight, FiChevronDown } from "react-icons/fi";
import Reveal from "@/_components/effects/Reveal";
import Header from "@/_components/headers/Header";
import { SOLUTIONSDATA } from "@/_data/SOLUTIONSDATA";
import Link from "next/link";
import SolutionsSection from "@/_components/sections/SolutionsSection";



const services = SOLUTIONSDATA

const process = [
  ["01", "Specify", "Engineering consultancy and design work to turn a requirement into a buildable specification."],
  ["02", "Prototype", "Product design and prototyping, with R&D where the answer does not exist off the shelf."],
  ["03", "Manufacture", "Fabrication, welding, assembly and finishing in our Bulawayo workshop."],
  ["04", "Support", "Installation, commissioning, repairs, upgrades and systems integration after handover."],
];





export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [counts, setCounts] = useState([0, 0, 0]);
  const [counted, setCounted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const node = document.getElementById("numbers");
    if (!node || counted) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setCounted(true);
      const start = performance.now();
      const duration = 1500;
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        setCounts([Math.round(26 * eased), Math.round(18 * eased), Math.round(6 * eased)]);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [counted]);


  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />

      <main id="main">
        <section className="hero" id="home">
          <div className="hero-backdrop"><div className="hero-lines" /><div className="hero-glow" /><div className="hero-blueprint"><span>ENGINEERING / 001</span><span>DESIGN · BUILD · SUPPORT</span><span>17°49' S / 31°03' E</span></div></div>
          <div className="hero-inner">
            <Reveal className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> ENGINEERING WITH PURPOSE <span className="eyebrow-line" /></div>
              <h1>We are<br /><em>CHARMTEQ.</em></h1>
              <p className="hero-lead">Engineering, innovation and technology to solve practical problems and contribute to Zimbabwe’s growth.</p>
              <div className="hero-actions"><a className="button button-primary" href="#solutions">Explore our capabilities <FiArrowUpRight /></a><a className="text-link" href="#mission">Discover who we are <FiArrowRight /></a></div>
            </Reveal>
            <div className="hero-side-note"><span>01 / 06</span><span>ENGINEERED IN ZIMBABWE</span></div>
          </div>
          <a className="scroll-cue" href="#mission"><span>SCROLL TO EXPLORE</span><FiChevronDown /></a>
          <div className="hero-bottomline"><span>BUILT ON INGENUITY.</span><span>DRIVEN BY POSSIBILITY.</span><span>© CHARMTEQ ENGINEERING</span></div>
        </section>

        <section className="mission section-pad" id="mission">
          <div className="section-kicker"><span>01</span><span>OUR CORE MISSION</span></div>
          <div className="mission-content">
            <Reveal><p className="display-statement">Engineering a better future, one <span>practical solution</span> at a time.</p></Reveal>
            <Reveal delay={.12} className="mission-detail"><p>We are committed to using our engineering expertise to create employment, develop young innovators, and contribute to sustainable industrial growth. Every project we undertake is another step toward building a stronger nation and a brighter future for Africa.</p><p>Based at 2 Park Road, Suburbs, Bulawayo, our highly skilled team designs, prototypes, and manufactures custom engineering products that transform productivity across agricultural and heavy industrial sectors.</p><a className="underlined-link" href="#solutions">Explore our capabilities <FiArrowUpRight /></a></Reveal>
          </div>
          <div className="mission-stamp">LOCAL<br />KNOW-HOW<br /><b>GLOBAL</b><br />STANDARDS</div>
        </section>


        <SolutionsSection />

        <section className="process-section section-pad">
          <div className="process-top"><div className="section-kicker"><span>03</span><span>OUR APPROACH</span></div><Reveal><h2>How we deliver<br /><span>excellence.</span></h2></Reveal><p>A structured engineering methodology from concept through to commissioning and ongoing support.</p></div>
          <div className="process-grid">{process.map(([no, title, desc], i) => <Reveal className="process-card" delay={i * .08} key={no}><span className="process-no">{no}</span><div className="process-marker"><span /></div><h3>{title}</h3><p>{desc}</p></Reveal>)}</div>
        </section>

        <section className="numbers-section" id="numbers">
          <div className="numbers-inner">{[{ value: counts[0], label: "PEOPLE ON THE TEAM" }, { value: counts[1], label: "ENGINEERING SERVICES" }, { value: counts[2], label: "CAPABILITY AREAS" }].map((item, i) => <Reveal className="number-item" key={item.label} delay={i * .1}><span className="number-value">{String(item.value).padStart(2, "0")}<sup>+</sup></span><span className="number-label">{item.label}</span></Reveal>)}</div>
        </section>

        <section className="contact-cta section-pad" id="contact">
          <div className="section-kicker"><span>04</span><span>HAVE A PROJECT IN MIND?</span></div>
          <Reveal><h2>Let’s make<br /><span>something work.</span></h2></Reveal>
          <div className="contact-bottom"><p>Tell us what you’re trying to solve. Our team is ready to help turn your next engineering challenge into a practical solution.</p><a className="button button-primary" href="mailto:info@charmteq.com?subject=Project%20enquiry">Start a conversation <FiArrowUpRight /></a></div>
        </section>
      </main>



    </>
  );
}
