"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowUpRight, FiArrowRight, FiMenu, FiX, FiMapPin, FiPhone, FiMail, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "../steel-and-industrial-fabrication/fabrication.css";
import "./heavy-engineering.css";

const navItems = [
  ["Home", "/"], ["Who we are", "/who-we-are"], ["Founder", "/who-we-are#leadership"],
  ["Fabrication", "/solutions/steel-and-industrial-fabrication"], ["Heavy Eng.", "/solutions/heavy-engineering"],
  ["Agri Eng.", "/solutions/agricultural-engineering"], ["Product Design", "/solutions/product-design-and-rapid-rd"], ["Smart Tech", "/solutions/smart-technology-and-podiums"],
  ["Site Support", "/#site"], ["News", "/#news"],
];

const capabilities = [
  ["01", "Mill Fabrication", "Complete ball and grinding mill fabrication, testing, and alignment."],
  ["02", "Heavy Shaft Turning", "Heavy shaft turning, trunnion bearing housings, and gear ring mounting."],
  ["03", "Dynamic Balancing", "Dynamic balancing, vibration testing, and industrial stress relief."],
  ["04", "Plant Reconditioning", "Reconditioning and precision modifications of existing plant equipment."],
];

const products = [
  { id: "01", title: "Grinding Mill Shells", desc: "Industrial grinding mill shells, machined trunnion and bearing housings, and gear ring mountings.", type: "mill", code: "MILL / ROTATING MACHINERY" },
  { id: "02", title: "Structural Base Frames", desc: "Fabricated structural base frames and heavy crusher support structures, built for strength, stability and reliable alignment.", type: "base", code: "STRUCTURAL / SUPPORT" },
  { id: "03", title: "Shaft Machining", desc: "Precision shaft machining, keyway cutting, heavy line boring and alignment for demanding industrial applications.", type: "shaft", code: "MACHINING / ALIGNMENT" },
  { id: "04", title: "Municipal Equipment", desc: "Municipal road maintenance equipment and large-scale assemblies designed for demanding field conditions.", type: "municipal", code: "MUNICIPAL / HEAVY DUTY" },
];

const related = [
  { title: "Steel & Industrial Fabrication", href: "/solutions/steel-and-industrial-fabrication", type: "frames", desc: "Custom steelwork and industrial fabrication." },
  { title: "Agricultural Engineering", href: "/solutions/agricultural-engineering", type: "agri", desc: "Practical equipment for productive agriculture." },
  { title: "Product Design & Rapid R&D", href: "/solutions/product-design-and-rapid-rd", type: "design", desc: "From technical concept to tested prototype." },
  { title: "Smart Technology & Podiums", href: "/solutions/smart-technology-and-podiums", type: "smart", desc: "Integrated technology and bespoke podium systems." },
  { title: "Site Commissioning & Support", href: "/#site", type: "site", desc: "Installation, commissioning and ongoing support." },
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .16 }} transition={{ duration: .7, delay, ease: [0.22, 1, .36, 1] }}>{children}</motion.div>;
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
      <nav className="desktop-nav" aria-label="Main navigation">{navItems.map(([label, href]) => <a key={label} href={href} className={label === "Heavy Eng." ? "active" : ""}>{label}</a>)}</nav>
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
      <div className="footer-column"><h4>SOLUTIONS</h4><a href="/solutions/steel-and-industrial-fabrication">Steel & Industrial Fabrication</a><a href="/solutions/heavy-engineering">Heavy Engineering</a><a href="/solutions/agricultural-engineering">Agricultural Engineering</a><a href="/solutions/product-design-and-rapid-rd">Product Design & Rapid R&D</a><a href="/solutions/smart-technology-and-podiums">Smart Technology & Podiums</a><a href="/#site">Site Commissioning & Support</a></div>
      <div className="footer-column"><h4>COMPANY</h4><a href="/who-we-are">Who we are</a><a href="/who-we-are#leadership">Founder</a><a href="/#contact">News</a><a href="/#contact">Contact & RFQ</a></div>
      <div className="footer-column contact-column"><h4>GET IN TOUCH</h4><p><FiMapPin /> 2 Park Road, Suburbs,<br />Bulawayo, Zimbabwe</p><a href="tel:+263292332117"><FiPhone /> +263 292 332117</a><a href="tel:+263779831688"><FiPhone /> +263 779 831 688</a><a href="mailto:info@charmteq.com"><FiMail /> info@charmteq.com</a></div>
    </div>
    <div className="footer-legal"><span>© 2026 CHARMTEQ Engineering. All rights reserved.</span><span>2 Park Road, Suburbs, Bulawayo, Zimbabwe</span><a href="https://hakili.co.zw/" target="_blank" rel="noreferrer">MADE BY HAKILI <FiArrowUpRight /></a></div>
  </footer>;
}

function ProjectVisual({ type, label, code }: { type: string; label: string; code: string }) {
  return <div className={`fabrication-visual heavy-visual visual-${type}`} role="img" aria-label={`${label} image placeholder`}>
    <div className="visual-grid"/><div className="visual-frame frame-a"/><div className="visual-frame frame-b"/><div className="visual-beam"/><div className="visual-glow"/>
    <div className="visual-caption"><span>CHARMTEQ / PROJECT VISUAL</span><strong>{label}</strong><small>PHOTOGRAPH PLACEHOLDER · {code}</small></div>
    <span className="visual-corner">CQ—{type.slice(0,2).toUpperCase()}</span>
  </div>;
}

export default function HeavyEngineeringPage() {
  const [slide, setSlide] = useState(0);
  const visible = [0, 1, 2].map(offset => related[(slide + offset) % related.length]);
  return <>
    <Header />
    <main className="fabrication-page heavy-page">
      <section className="fab-hero fab-wrap">
        <div className="fab-breadcrumb"><a href="/">HOME</a><span>/</span><span>SOLUTIONS</span><span>/</span><span>HEAVY ENGINEERING</span></div>
        <Reveal><p className="fab-eyebrow"><i/> ENGINEER · MACHINE · REBUILD</p><h1>Heavy Engineering<span>.</span></h1></Reveal>
        <Reveal delay={.12}><ProjectVisual type="hero-heavy" label="Heavy engineering / grinding mill assembly" code="GRINDING MILL · TRUNNIONS · MACHINED BASE" /></Reveal>
      </section>

      <section className="fab-overview"><div className="fab-wrap fab-overview-grid"><Reveal><p className="fab-kicker">OVERVIEW</p></Reveal><div><Reveal><h2>Large-scale assemblies, municipal equipment, mining-related work, and industrial-grade components engineered for extreme durability.</h2></Reveal><Reveal delay={.1} className="fab-overview-copy"><p>Design, machining, and full fabrication of heavy rotating mining machinery, trunnions, shell bodies, drive gears, and heavy fabricated sub-bases. Built to operate continuously under demanding duty cycles.</p></Reveal></div></div></section>

      <section className="capabilities-section fab-wrap"><Reveal><p className="fab-kicker">CAPABILITIES</p><h2>What this covers<span>.</span></h2></Reveal><div className="capabilities-grid">{capabilities.map(([no,title,desc],i)=><Reveal className="capability-card" delay={i*.07} key={no}><span>{no}</span><h3>{title}</h3><p>{desc}</p></Reveal>)}</div></section>

      <section className="products-section" aria-label="Heavy engineering solutions">{products.map((item,i)=><article className={`product-row ${i%2 ? "product-row-flip" : ""}`} key={item.id}><Reveal className="product-copy"><div className="product-meta"><span>{item.id} / 04</span><span>HEAVY ENGINEERING</span></div><h2>{item.title}</h2><p>{item.desc}</p><a className="product-link" href="/#contact">Learn more <span><FiArrowRight/></span></a></Reveal><Reveal className="product-image" delay={.1}><ProjectVisual type={item.type} label={item.title} code={item.code}/></Reveal></article>)}</section>

      <section className="related-section"><div className="fab-wrap"><div className="related-heading"><Reveal><p className="fab-kicker">EXPLORE OUR EXPERTISE</p><h2>More solutions<span>.</span></h2></Reveal><div className="related-controls"><button aria-label="Previous solutions" onClick={() => setSlide((slide - 1 + related.length) % related.length)}><FiChevronLeft/></button><button aria-label="Next solutions" onClick={() => setSlide((slide + 1) % related.length)}><FiChevronRight/></button></div></div><div className="related-grid">{visible.map((item,i)=><Reveal className="related-card" delay={i*.07} key={item.type}><a href={item.href}><ProjectVisual type={item.type} label={item.title} code="RELATED SOLUTION"/><div className="related-card-copy"><h3>{item.title}</h3><p>{item.desc}</p><span>EXPLORE <FiArrowUpRight/></span></div></a></Reveal>)}</div></div></section>

      <section className="fab-contact-band"><div className="fab-wrap fab-contact-inner"><div><p className="fab-kicker">HAVE A REQUIREMENT?</p><h2>Let’s engineer<br/><span>the heavy work.</span></h2><p>Talk to our team about a mining, municipal or industrial engineering requirement. We’ll help shape a durable solution around your operation.</p></div><a className="fab-button" href="/#contact">START A PROJECT <FiArrowUpRight/></a></div></section>
    </main>
    <Footer />
  </>;
}
