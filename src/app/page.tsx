"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowUpRight, FiArrowRight, FiMenu, FiX, FiChevronDown, FiMapPin, FiPhone, FiMail } from "react-icons/fi";

const services = [
  { no: "01", title: "Steel & Industrial Fabrication", short: "Fabrication", desc: "Custom structural steelwork, containers, skip bins, trailers, and specialized equipment for industrial operations built to global engineering standards.", tag: "MADE TO PERFORM", visual: "steel" },
  { no: "02", title: "Heavy Engineering", short: "Heavy engineering", desc: "Large-scale assemblies, municipal equipment, mining-related work, and industrial-grade components engineered for extreme durability.", tag: "BUILT FOR THE TOUGH", visual: "heavy" },
  { no: "03", title: "Agricultural Engineering", short: "Agricultural", desc: "Water handling, pumping solutions, trailers, and practical machinery built specifically to withstand rugged African farming environments.", tag: "ENGINEERED FOR AFRICA", visual: "agri" },
  { no: "04", title: "Product Design & Rapid R&D", short: "Product design", desc: "Translating concepts to physical products through finite element analysis, 3D CAD modeling, and rapid physical prototyping.", tag: "IDEAS INTO REALITY", visual: "design" },
  { no: "05", title: "Smart Technology & Podiums", short: "Smart technology", desc: "Interactive displays, acoustics DSPs, motorized height adjustment, and custom luxury hardwood finishes integrated into presidential podiums.", tag: "INTELLIGENCE INTEGRATED", visual: "smart" },
  { no: "06", title: "Site Commissioning & Support", short: "Site support", desc: "On-site rigging, mechanical alignment, electrical integration, and preventative maintenance schedules for long-term reliability.", tag: "THERE WHEN IT MATTERS", visual: "site" },
];

const process = [
  ["01", "Specify", "Engineering consultancy and design work to turn a requirement into a buildable specification."],
  ["02", "Prototype", "Product design and prototyping, with R&D where the answer does not exist off the shelf."],
  ["03", "Manufacture", "Fabrication, welding, assembly and finishing in our Bulawayo workshop."],
  ["04", "Support", "Installation, commissioning, repairs, upgrades and systems integration after handover."],
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function ImagePlaceholder({ label, variant, large = false }: { label: string; variant: string; large?: boolean }) {
  return (
    <div className={`image-placeholder ${variant} ${large ? "image-placeholder--large" : ""}`} role="img" aria-label={`${label} image placeholder`}>
      <div className="placeholder-grid" />
      <div className="placeholder-cross cross-one" /><div className="placeholder-cross cross-two" />
      <div className="placeholder-orbit" />
      <div className="placeholder-center"><span className="placeholder-index">CHARMTEQ / VISUAL {variant.toUpperCase()}</span><span className="placeholder-label">{label}</span><span className="placeholder-hint">IMAGE PLACEHOLDER — REPLACE WITH PROJECT PHOTOGRAPHY</span></div>
      <span className="placeholder-corner">CQ—{variant.slice(0,2).toUpperCase()}</span>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [counts, setCounts] = useState([0,0,0]);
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
        const eased = 1 - Math.pow(1-p, 4);
        setCounts([Math.round(26*eased), Math.round(18*eased), Math.round(6*eased)]);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [counted]);

  const closeMenu = () => setMenuOpen(false);
  const navLinks = [["Home","#home"],["Who we are","#mission"],["Fabrication","#fabrication"],["Heavy Eng.","#heavy"],["Agri Eng.","#agri"],["Product Design","#design"],["Smart Tech","#smart"],["Site Support","#site"],["Contact","#contact"]];

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-shell">
          <a href="#home" className="brand" aria-label="CHARMTEQ Engineering home"><Image src="/images/logo.jpg" alt="CHARMTEQ Engineering" width={162} height={76} priority /></a>
          <nav className="desktop-nav" aria-label="Main navigation">{navLinks.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
          <a className="nav-cta" href="#contact">Start a project <FiArrowUpRight /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <FiX /> : <FiMenu />}</button>
        </div>
        <motion.div className="mobile-menu" initial={false} animate={{ height: menuOpen ? "auto" : 0, opacity: menuOpen ? 1 : 0 }} transition={{ duration: .28 }}>
          {navLinks.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}<FiArrowUpRight /></a>)}
          <a href="#contact" onClick={closeMenu}>Start a project <FiArrowUpRight /></a>
        </motion.div>
      </header>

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
          <div className="mission-stamp">LOCAL<br/>KNOW-HOW<br/><b>GLOBAL</b><br/>STANDARDS</div>
        </section>

        <section className="solutions" id="solutions">
          <div className="solutions-heading section-pad"><div><div className="section-kicker"><span>02</span><span>WHAT WE DO</span></div><h2>Built to solve.<br/><span>Made to matter.</span></h2></div><p>From the first sketch to the final installation, we bring engineering ideas to life with precision, creativity and care.</p></div>
          {services.map((service, index) => (
            <article className={`service-row ${index % 2 ? "service-row-reverse" : ""}`} id={["fabrication","heavy","agri","design","smart","site"][index]} key={service.no}>
              <Reveal className="service-copy">
                <div className="service-meta"><span>{service.no} / 06</span><span>{service.tag}</span></div>
                <h3>{service.title}</h3><p>{service.desc}</p>
                <a className="service-link" href="#contact">Discuss a project <span><FiArrowUpRight /></span></a>
              </Reveal>
              <Reveal className="service-visual" delay={.1}><ImagePlaceholder label={service.short} variant={service.visual} /></Reveal>
            </article>
          ))}
        </section>

        <section className="process-section section-pad">
          <div className="process-top"><div className="section-kicker"><span>03</span><span>OUR APPROACH</span></div><Reveal><h2>How we deliver<br/><span>excellence.</span></h2></Reveal><p>A structured engineering methodology from concept through to commissioning and ongoing support.</p></div>
          <div className="process-grid">{process.map(([no,title,desc],i)=><Reveal className="process-card" delay={i*.08} key={no}><span className="process-no">{no}</span><div className="process-marker"><span /></div><h3>{title}</h3><p>{desc}</p></Reveal>)}</div>
        </section>

        <section className="numbers-section" id="numbers">
          <div className="numbers-inner">{[{value:counts[0],label:"PEOPLE ON THE TEAM"},{value:counts[1],label:"ENGINEERING SERVICES"},{value:counts[2],label:"CAPABILITY AREAS"}].map((item,i)=><Reveal className="number-item" key={item.label} delay={i*.1}><span className="number-value">{String(item.value).padStart(2,"0")}<sup>+</sup></span><span className="number-label">{item.label}</span></Reveal>)}</div>
        </section>

        <section className="contact-cta section-pad" id="contact">
          <div className="section-kicker"><span>04</span><span>HAVE A PROJECT IN MIND?</span></div>
          <Reveal><h2>Let’s make<br/><span>something work.</span></h2></Reveal>
          <div className="contact-bottom"><p>Tell us what you’re trying to solve. Our team is ready to help turn your next engineering challenge into a practical solution.</p><a className="button button-primary" href="mailto:info@charmteq.com?subject=Project%20enquiry">Start a conversation <FiArrowUpRight /></a></div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand"><Image src="/images/logo.jpg" alt="CHARMTEQ Engineering" width={188} height={88} /><p>Engineering, innovation and technology for a stronger industrial future.</p></div>
          <div className="footer-column"><h4>CAPABILITIES</h4>{services.map(s=><a key={s.no} href={`#${["fabrication","heavy","agri","design","smart","site"][Number(s.no)-1]}`}>{s.title}</a>)}</div>
          <div className="footer-column"><h4>EXPLORE</h4><a href="#mission">Who we are</a><a href="#solutions">Our solutions</a><a href="#contact">Contact & RFQ</a></div>
          <div className="footer-column contact-column"><h4>GET IN TOUCH</h4><p><FiMapPin /> 2 Park Road, Suburbs,<br/>Bulawayo, Zimbabwe</p><a href="tel:+263292332117"><FiPhone /> +263 292 332117</a><a href="tel:+263779831688"><FiPhone /> +263 779 831 688</a><a href="mailto:info@charmteq.com"><FiMail /> info@charmteq.com</a></div>
        </div>
        <div className="footer-legal"><span>© 2026 CHARMTEQ Engineering. All rights reserved.</span><span>CREATIVITY IN WHAT WE SPEAK.</span><a href="https://hakili.co.zw/" target="_blank" rel="noreferrer">MADE BY HAKILI <FiArrowUpRight /></a></div>
      </footer>
    </>
  );
}
