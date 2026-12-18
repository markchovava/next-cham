"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import "./who-we-are.css";
import { FiArrowUpRight, FiMenu, FiX, FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { NAVDATA } from "@/_data/NAVDATA";

const navItems = NAVDATA;

const values = [
  ["01", "Innovation", "Designing and delivering cutting-edge engineering products tailored to client needs."],
  ["02", "Integrity & Quality", "Upholding strict professionalism, honesty, and high-quality workmanship in everything we build."],
  ["03", "Safety & Excellence", "Ensuring safe operations and striving for operational excellence across fabrication and installations."],
  ["04", "Customer Satisfaction", "Providing exceptional services, timely delivery, and professional after-sales support."],
];

const directors = [
  { name: "Mr Davison L. Munzverengi", role: "Board — Chairman", initials: "DM", tone: "warm" },
  { name: "Dr Joshua Maponga", role: "Director — Research, Technology & Innovation", initials: "JM", tone: "earth" },
  { name: "Ms Rudo C. Mhokore", role: "Director — Commercialization & Investments", initials: "RM", tone: "rose" },
  { name: "Mr. Simbarashe Shonhiwa", role: "Director — Institutional Affairs & Governance", initials: "SS", tone: "blue" },
  { name: "Mr. Munyaradzi D. Muzenda", role: "Director — Marketing, Programs & Partnerships", initials: "MM", tone: "stone" },
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: .7, delay, ease: [0.22, 1, .36, 1] }}>{children}</motion.div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", update, { passive: true }); update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
    <div className="nav-shell">
      <a href="/" className="brand" aria-label="CHARMTEQ Engineering home"><Image src="/images/logo.jpg" alt="CHARMTEQ Engineering" width={162} height={76} priority /></a>
      <nav className="desktop-nav" aria-label="Main navigation">{navItems.map(([label, href]) => <a key={label} href={href} className={label === "Who we are" ? "active" : ""}>{label}</a>)}</nav>
      <a className="nav-cta" href="/#contact">Start a project <FiArrowUpRight /></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <FiX /> : <FiMenu />}</button>
    </div>
    <motion.nav className="mobile-menu" initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: .25 }} aria-label="Mobile navigation">
      {navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}<FiArrowUpRight /></a>)}
      <a href="/#contact" onClick={() => setOpen(false)}>Start a project <FiArrowUpRight /></a>
    </motion.nav>
  </header>;
}

function Footer() {
  return <footer className="footer">
    <div className="footer-main">
      <div className="footer-brand"><Image src="/images/logo.jpg" alt="CHARMTEQ Engineering" width={188} height={88} /><p>We push the boundaries of engineering, creating practical solutions that contribute to a stronger industrial future.</p></div>
      <div className="footer-column"><h4>SOLUTIONS</h4><a href="/#fabrication">Steel & Industrial Fabrication</a><a href="/#heavy">Heavy Engineering</a><a href="/#agri">Agricultural Engineering</a><a href="/#design">Product Design & Rapid R&D</a><a href="/#smart">Smart Technology & Podiums</a><a href="/#site">Site Commissioning & Support</a></div>
      <div className="footer-column"><h4>COMPANY</h4><a href="/who-we-are">Who we are</a><a href="/#mission">Our approach</a><a href="/#contact">Contact & RFQ</a></div>
      <div className="footer-column contact-column"><h4>GET IN TOUCH</h4><p><FiMapPin /> 2 Park Road, Suburbs,<br />Bulawayo, Zimbabwe</p><a href="tel:+263292332117"><FiPhone /> +263 292 332117</a><a href="tel:+263779831688"><FiPhone /> +263 779 831 688</a><a href="mailto:info@charmteq.com"><FiMail /> info@charmteq.com</a></div>
    </div>
    <div className="footer-legal"><span>© 2026 CHARMTEQ Engineering. All rights reserved.</span><span>2 Park Road, Suburbs, Bulawayo, Zimbabwe</span><a href="https://hakili.co.zw/" target="_blank" rel="noreferrer">MADE BY HAKILI <FiArrowUpRight /></a></div>
  </footer>;
}

function PortraitPlaceholder({ initials, tone, name }: { initials: string; tone: string; name: string }) {
  return <div className={`portrait-placeholder ${tone}`} role="img" aria-label={`${name} portrait placeholder`}><div className="portrait-ring" /><span>{initials}</span><small>PORTRAIT IMAGE</small></div>;
}

export default function WhoWeArePage() {
  const [stats, setStats] = useState([0, 0, 0]);
  useEffect(() => {
    const node = document.getElementById("about-stats");
    if (!node) return;
    let fired = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || fired) return;
      fired = true;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 1300, 1), eased = 1 - Math.pow(1 - p, 4);
        setStats([Math.round(26 * eased), Math.round(18 * eased), Math.round(6 * eased)]);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick); observer.disconnect();
    }, { threshold: .3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <>
    <Header />
    <main className="about-page">
      <section className="about-hero section-wrap">
        <div className="about-breadcrumb"><a href="/">HOME</a><span>/</span><span>WHO WE ARE</span></div>
        <Reveal><p className="about-eyebrow"><span /> THE PEOPLE & PURPOSE BEHIND THE WORK</p><h1>Who we are<span>.</span></h1></Reveal>
        <Reveal delay={.12} className="about-office-image"><Image src="/images/who-office-hero.jpg" alt="CHARMTEQ office and reception — image from supplied design reference" fill priority sizes="(max-width: 800px) 100vw, 85vw" /></Reveal>
      </section>

      <section className="about-overview">
        <div className="section-wrap overview-grid"><Reveal><p className="about-kicker">OVERVIEW</p></Reveal><div><Reveal><h2>We push the boundaries of <span>engineering.</span></h2></Reveal><Reveal delay={.1} className="overview-copy"><p>Established in 2025 with a team of 26 people and based at 2 Park Road, Suburbs, Bulawayo, Zimbabwe, CHARMTEQ Engineering originated as Cham Engineering & Projects (Pty) Ltd in South Africa in 2020, before being incorporated in Zimbabwe.</p><p>Our vision is to become Zimbabwe’s leading engineering and innovation company, delivering world-class manufacturing, fabrication, agricultural technologies and smart engineering solutions that transform industries across Africa.</p></Reveal></div></div>
      </section>

      <section className="about-stats" id="about-stats"><div className="section-wrap stats-grid">{[{ n: stats[0], label: "PEOPLE ON THE TEAM" }, { n: stats[1], label: "ENGINEERING SERVICES" }, { n: stats[2], label: "CAPABILITY AREAS" }].map((item, i) => <Reveal key={item.label} delay={i * .08}><p className="stats-number">{String(item.n).padStart(2, "0")}</p><p className="stats-label">{item.label}</p></Reveal>)}</div></section>

      <section className="values-section section-wrap"><Reveal><p className="about-kicker">OUR PRINCIPLES</p><h2>What we hold to<span>.</span></h2></Reveal><div className="values-grid">{values.map(([no, title, desc], i) => <Reveal className="value-card" delay={i * .07} key={no}><span className="value-number">{no}</span><h3>{title}</h3><p>{desc}</p></Reveal>)}</div></section>

      <section className="leadership-section section-wrap"><Reveal><p className="about-kicker">LEADERSHIP</p><h2>Executive Leadership<span>.</span></h2></Reveal>
        <Reveal className="ceo-card" delay={.1}><div className="ceo-portrait"><PortraitPlaceholder initials="CM" tone="executive" name="Eng Chamunorwa Madakadze" /></div><div className="ceo-copy"><p className="about-kicker">EXECUTIVE LEADERSHIP & FOUNDER</p><h3>Eng Chamunorwa Madakadze</h3><p className="ceo-role">Founder & Managing Director / Chief Executive Officer</p><p>Leading CHARMTEQ’s vision to transform industrial fabrication, heavy machinery manufacturing, agricultural innovation and smart engineering systems across Africa.</p><a href="/#contact" className="profile-link">VIEW PROFILE & ENQUIRE <FiArrowUpRight /></a></div></Reveal>
        <div className="board-heading"><p className="about-kicker">GOVERNANCE & STRATEGY</p><h3>Board & Executive Team</h3></div>
        <div className="directors-grid">{directors.map((person, i) => <Reveal className="director-card" delay={i * .06} key={person.initials}><PortraitPlaceholder initials={person.initials} tone={person.tone} name={person.name} /><div className="director-info"><h4>{person.name}</h4><p>{person.role}</p></div></Reveal>)}</div>
      </section>

      <section className="partner-section"><div className="section-wrap partner-grid"><Reveal><p className="about-kicker">LET’S BUILD SOMETHING MEANINGFUL</p><h2>Partner with us<span>.</span></h2><p>Explore how we can solve your engineering and manufacturing challenges.</p><a className="partner-button" href="/#contact">START A CONVERSATION <FiArrowUpRight /></a></Reveal><Reveal delay={.12}><div className="partner-image"><div className="partner-image-grid" /><div className="partner-building"><span>CHARMTEQ</span><small>ENGINEERING / ZIMBABWE</small></div><p>OUR HOME IN BULAWAYO</p></div></Reveal></div></section>
    </main>
    <Footer />
  </>;
}
