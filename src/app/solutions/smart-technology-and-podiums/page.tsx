"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowUpRight, FiArrowRight, FiMenu, FiX, FiMapPin, FiPhone, FiMail, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "../steel-and-industrial-fabrication/fabrication.css";
import "./smart-technology.css";
import { NAVDATA } from "@/_data/NAVDATA";

const navItems = NAVDATA;


const capabilities = [
  ["01", "Touch Monitors & Prompters", "High-resolution touch displays, integrated control interfaces and professional prompting systems."],
  ["02", "Broadcast Audio Routing", "Professional-grade audio routing, signal distribution and integrated broadcast connectivity."],
  ["03", "Uninterruptible Power Supply", "Reliable backup power systems designed to keep critical equipment running."],
  ["04", "Luxury Finishes", "Custom luxury hardwood finishes and refined detailing for premium installations."],
];
const services = [
  { id: "01", title: "Presidential Podiums", desc: "Smart podiums built to combine functionality, refined design and seamless presentation control.", type: "podium", code: "CUSTOM PODIUMS / INTEGRATED CONTROL" },
  { id: "02", title: "Embedded Touch Displays", desc: "Embedded touchscreen interfaces for intuitive control of connected systems.", type: "touch", code: "TOUCH INTERFACES / SYSTEM CONTROL" },
  { id: "03", title: "Integrated Sound Systems", desc: "Classroom, boardroom and conference-room sound systems with professional acoustic performance.", type: "audio", code: "AUDIO ROUTING / ACOUSTICS" },
  { id: "04", title: "Motorized Adjustments", desc: "Motorized height-adjustment systems, precision drives and custom mechanisms for adaptable workspaces.", type: "motor", code: "MOTORIZED SYSTEMS / MECHANICAL DESIGN" },
];
const related = [
  { title: "Steel & Industrial Fabrication", href: "/solutions/steel-and-industrial-fabrication", type: "frames", desc: "Custom steelwork and industrial fabrication." },
  { title: "Heavy Engineering", href: "/solutions/heavy-engineering", type: "heavy", desc: "Large-scale assemblies and precision machining." },
  { title: "Agricultural Engineering", href: "/solutions/agricultural-engineering", type: "agri", desc: "Practical machinery for African farming." },
  { title: "Product Design & Rapid R&D", href: "/solutions/product-design-and-rapid-rd", type: "design", desc: "CAD design, analysis and prototyping." },
  { title: "Site Commissioning & Support", href: "/#site", type: "site", desc: "Installation, commissioning and ongoing support." },
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
function Header() {
  const [open, setOpen] = useState(false); const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const update = () => setScrolled(window.scrollY > 20); window.addEventListener("scroll", update, { passive: true }); update(); return () => window.removeEventListener("scroll", update); }, []);
  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}><div className="nav-shell">
    <a href="/" className="brand" aria-label="CHARMTEQ Engineering home"><Image src="/images/logo.jpg" alt="CHARMTEQ Engineering" width={162} height={76} priority /></a>
    <nav className="desktop-nav" aria-label="Main navigation">
      {navItems.map(([label, href]) => <a key={label} href={href} className={label === "Smart Tech" ? "active" : ""}>{label}</a>)}</nav>
    <a className="nav-cta" href="/#contact">Start a project <FiArrowUpRight /></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <FiX /> : <FiMenu />}</button>
  </div><motion.nav className="mobile-menu" initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: .25 }} aria-label="Mobile navigation">{navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}<FiArrowUpRight /></a>)}<a href="/#contact" onClick={() => setOpen(false)}>Start a project <FiArrowUpRight /></a></motion.nav></header>;
}
function Footer() {
  return <footer className="footer"><div className="footer-main">
    <div className="footer-brand"><Image src="/images/logo.jpg" alt="CHARMTEQ Engineering" width={188} height={88} /><p>We push the boundaries of engineering, creating practical solutions that contribute to a stronger industrial future.</p></div>
    <div className="footer-column"><h4>SOLUTIONS</h4><a href="/solutions/steel-and-industrial-fabrication">Steel & Industrial Fabrication</a><a href="/solutions/heavy-engineering">Heavy Engineering</a><a href="/solutions/agricultural-engineering">Agricultural Engineering</a><a href="/solutions/product-design-and-rapid-rd">Product Design & Rapid R&D</a><a href="/solutions/smart-technology-and-podiums">Smart Technology & Podiums</a><a href="/#site">Site Commissioning & Support</a></div>
    <div className="footer-column"><h4>COMPANY</h4><a href="/who-we-are">Who we are</a><a href="/who-we-are#leadership">Founder</a><a href="/#news">News</a><a href="/#contact">Contact & RFQ</a></div>
    <div className="footer-column contact-column"><h4>GET IN TOUCH</h4><p><FiMapPin /> 2 Park Road, Suburbs,<br />Bulawayo, Zimbabwe</p><a href="tel:+263292332117"><FiPhone /> +263 292 332117</a><a href="tel:+263779831688"><FiPhone /> +263 779 831 688</a><a href="mailto:info@charmteq.com"><FiMail /> info@charmteq.com</a></div>
  </div><div className="footer-legal"><span>© 2026 CHARMTEQ Engineering. All rights reserved.</span><span>2 Park Road, Suburbs, Bulawayo, Zimbabwe</span><a href="https://hakili.co.zw/" target="_blank" rel="noreferrer">MADE BY HAKILI <FiArrowUpRight /></a></div></footer>;
}
function SmartVisual({ type, label, code }: { type: string; label: string; code: string }) {
  return <div className={`fabrication-visual smart-visual smart-${type}`} role="img" aria-label={`${label} image placeholder`}>
    <div className="smart-scene"><div className="smart-panel"><span className="smart-screen"><i /><i /><i /><b>CHARMTEQ</b><small>CONTROL INTERFACE</small></span><span className="smart-side" /><span className="smart-base" /></div><span className="smart-light light-a" /><span className="smart-light light-b" /></div>
    <div className="visual-caption"><span>CHARMTEQ / SMART SYSTEMS</span><strong>{label}</strong><small>IMAGE PLACEHOLDER · {code}</small></div><span className="visual-corner">ST—{type.slice(0, 2).toUpperCase()}</span>
  </div>;
}
export default function SmartTechnologyPage() {
  const [slide, setSlide] = useState(0); const visible = [0, 1, 2, 3].map((offset) => related[(slide + offset) % related.length]);
  return <>
    <Header />
    <main className="fabrication-page smart-page">
      <section className="fab-hero fab-wrap"><div className="fab-breadcrumb"><a href="/">HOME</a><span>/</span><span>SOLUTIONS</span><span>/</span><span>SMART TECHNOLOGY & PODIUMS</span></div>
        <Reveal><p className="fab-eyebrow"><i /> CONNECTED SPACES / INTELLIGENT SYSTEMS</p><h1>Smart Technology &amp;<br /> Podiums<span>.</span></h1></Reveal>
        <Reveal delay={.12}><SmartVisual type="hero" label="Integrated smart podium system" code="TOUCH DISPLAYS · AUDIO · MOTORIZED CONTROL" /></Reveal>
      </section>
      <section className="fab-overview"><div className="fab-wrap fab-overview-grid"><Reveal><p className="fab-kicker">OVERVIEW</p></Reveal><div><Reveal><h2>Interactive displays, acoustics DSPs, motorized height adjustment, and custom luxury hardwood finishes integrated into presidential podiums.</h2></Reveal><Reveal delay={.1} className="fab-overview-copy"><p>Purpose-built smart presentation environments for boardrooms, conference spaces, institutions and executive settings. CHARMTEQ brings together intuitive touch control, professional audio routing, dependable power systems and carefully finished furniture into one cohesive solution.</p></Reveal></div></div></section>
      <section className="capabilities-section fab-wrap"><Reveal><p className="fab-kicker">CAPABILITIES</p><h2>What this covers<span>.</span></h2></Reveal><div className="capabilities-grid">{capabilities.map(([no, title, desc], i) => <Reveal className="capability-card" delay={i * .07} key={no}><span>{no}</span><h3>{title}</h3><p>{desc}</p></Reveal>)}</div></section>
      <section className="products-section" aria-label="Smart technology services">{services.map((item, i) => <article className={`product-row ${i % 2 ? "product-row-flip" : ""}`} key={item.id}><Reveal className="product-copy"><div className="product-meta"><span>{item.id} / 04</span><span>SMART TECHNOLOGY & PODIUMS</span></div><h2>{item.title}</h2><p>{item.desc}</p><a className="product-link" href="/#contact">Learn more <span><FiArrowRight /></span></a></Reveal><Reveal className="product-image" delay={.1}><SmartVisual type={item.type} label={item.title} code={item.code} /></Reveal></article>)}</section>
      <section className="related-section"><div className="fab-wrap"><div className="related-heading"><Reveal><p className="fab-kicker">EXPLORE OUR EXPERTISE</p><h2>More solutions<span>.</span></h2></Reveal><div className="related-controls"><button aria-label="Previous solutions" onClick={() => setSlide((slide - 1 + related.length) % related.length)}><FiChevronLeft /></button><button aria-label="Next solutions" onClick={() => setSlide((slide + 1) % related.length)}><FiChevronRight /></button></div></div><div className="related-grid">{visible.map((item, i) => <Reveal className="related-card" delay={i * .06} key={item.type}><a href={item.href}><SmartVisual type={item.type} label={item.title} code="RELATED SOLUTION" /><div className="related-card-copy"><h3>{item.title}</h3><p>{item.desc}</p><span>EXPLORE <FiArrowUpRight /></span></div></a></Reveal>)}</div></div></section>
      <section className="fab-contact-band"><div className="fab-wrap fab-contact-inner"><div><p className="fab-kicker">UPGRADE YOUR PRESENTATION SPACE</p><h2>Make every<br /><span>connection count.</span></h2><p>Talk to our team about a custom podium, integrated AV system or smart workspace designed around the way you work.</p></div><a className="fab-button" href="/#contact">START A PROJECT <FiArrowUpRight /></a></div></section>
    </main><Footer /></>;
}
