"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  FiArrowUpRight, FiArrowRight, FiMenu, FiX,
  FiMapPin, FiPhone, FiMail, FiChevronLeft, FiChevronRight,
} from "react-icons/fi";
import "../steel-and-industrial-fabrication/fabrication.css";
import "./product-design.css";
import { NAVDATA } from "@/_data/NAVDATA";

const navItems = NAVDATA;


const capabilities = [
  ["01", "3D CAD Modeling", "3D mechanical CAD modeling, motion simulation, and exploded technical views."],
  ["02", "Stress Analysis & FEA", "Material selection, stress analysis, and weight optimization."],
  ["03", "Rapid Prototyping", "Rapid physical prototyping in metals, composites, and polymers."],
  ["04", "Design for Manufacturing", "Design for local manufacturing (DFM) and mass-production readiness."],
];

const products = [
  {
    id: "01",
    title: "Concept Prototyping",
    desc: "Translating napkin sketches and ideas into physical, functional prototypes.",
    type: "concept",
    code: "IDEATION / CONCEPT / PROTOTYPE",
  },
  {
    id: "02",
    title: "FEA Simulation Reports",
    desc: "Finite element analysis (FEA), stress analysis, and weight optimization.",
    type: "fea",
    code: "SIMULATION / STRESS / OPTIMISATION",
  },
  {
    id: "03",
    title: "CAD Technical Drawings",
    desc: "3D mechanical modeling, technical drawings, and preparation for local production.",
    type: "cad",
    code: "3D CAD / DETAILING / PRODUCTION",
  },
];

const related = [
  { title: "Steel & Industrial Fabrication", href: "/solutions/steel-and-industrial-fabrication", type: "frames", desc: "Custom steelwork and industrial fabrication." },
  { title: "Heavy Engineering", href: "/solutions/heavy-engineering", type: "heavy", desc: "Large-scale assemblies and precision machining." },
  { title: "Agricultural Engineering", href: "/solutions/agricultural-engineering", type: "agri", desc: "Practical machinery for African farming." },
  { title: "Smart Technology & Podiums", href: "/solutions/smart-technology-and-podiums", type: "smart", desc: "Integrated technology and bespoke podium systems." },
  { title: "Site Commissioning & Support", href: "/#site", type: "site", desc: "Installation, commissioning and ongoing support." },
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-shell">
        <a href="/" className="brand" aria-label="CHARMTEQ Engineering home">
          <Image src="/images/logo.jpg" alt="CHARMTEQ Engineering" width={162} height={76} priority />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} className={label === "Product Design" ? "active" : ""}>{label}</a>
          ))}
        </nav>
        <a className="nav-cta" href="/#contact">Start a project <FiArrowUpRight /></a>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
      <motion.nav
        className="mobile-menu"
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        aria-label="Mobile navigation"
      >
        {navItems.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setOpen(false)}>{label}<FiArrowUpRight /></a>
        ))}
        <a href="/#contact" onClick={() => setOpen(false)}>Start a project <FiArrowUpRight /></a>
      </motion.nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Image src="/images/logo.jpg" alt="CHARMTEQ Engineering" width={188} height={88} />
          <p>We push the boundaries of engineering, creating practical solutions that contribute to a stronger industrial future.</p>
        </div>
        <div className="footer-column">
          <h4>SOLUTIONS</h4>
          <a href="/solutions/steel-and-industrial-fabrication">Steel & Industrial Fabrication</a>
          <a href="/solutions/heavy-engineering">Heavy Engineering</a>
          <a href="/solutions/agricultural-engineering">Agricultural Engineering</a>
          <a href="/solutions/product-design-and-rapid-rd">Product Design & Rapid R&D</a>
          <a href="/solutions/smart-technology-and-podiums">Smart Technology & Podiums</a>
          <a href="/#site">Site Commissioning & Support</a>
        </div>
        <div className="footer-column">
          <h4>COMPANY</h4>
          <a href="/who-we-are">Who we are</a>
          <a href="/who-we-are#leadership">Founder</a>
          <a href="/#news">News</a>
          <a href="/#contact">Contact & RFQ</a>
        </div>
        <div className="footer-column contact-column">
          <h4>GET IN TOUCH</h4>
          <p><FiMapPin /> 2 Park Road, Suburbs,<br />Bulawayo, Zimbabwe</p>
          <a href="tel:+263292332117"><FiPhone /> +263 292 332117</a>
          <a href="tel:+263779831688"><FiPhone /> +263 779 831 688</a>
          <a href="mailto:info@charmteq.com"><FiMail /> info@charmteq.com</a>
        </div>
      </div>
      <div className="footer-legal">
        <span>© 2026 CHARMTEQ Engineering. All rights reserved.</span>
        <span>2 Park Road, Suburbs, Bulawayo, Zimbabwe</span>
        <a href="https://hakili.co.zw/" target="_blank" rel="noreferrer">MADE BY HAKILI <FiArrowUpRight /></a>
      </div>
    </footer>
  );
}

function DesignVisual({ type, label, code }: { type: string; label: string; code: string }) {
  return (
    <div className={`fabrication-visual design-visual design-${type}`} role="img" aria-label={`${label} image placeholder`}>
      <div className="design-blueprint">
        <span className="blueprint-line line-one" />
        <span className="blueprint-line line-two" />
        <span className="blueprint-ring ring-one" />
        <span className="blueprint-ring ring-two" />
        <span className="blueprint-axis axis-one" />
        <span className="blueprint-axis axis-two" />
        <span className="blueprint-block block-one" />
        <span className="blueprint-block block-two" />
      </div>
      <div className="visual-caption">
        <span>CHARMTEQ / DESIGN STUDIO</span>
        <strong>{label}</strong>
        <small>IMAGE PLACEHOLDER · {code}</small>
      </div>
      <span className="visual-corner">R&amp;D—{type.slice(0, 2).toUpperCase()}</span>
    </div>
  );
}

export default function ProductDesignPage() {
  const [slide, setSlide] = useState(0);
  const visible = [0, 1, 2].map((offset) => related[(slide + offset) % related.length]);

  return (
    <>
      <Header />
      <main className="fabrication-page product-design-page">
        <section className="fab-hero fab-wrap">
          <div className="fab-breadcrumb">
            <a href="/">HOME</a><span>/</span><span>SOLUTIONS</span><span>/</span><span>PRODUCT DESIGN &amp; RAPID R&amp;D</span>
          </div>
          <Reveal>
            <p className="fab-eyebrow"><i /> FROM CONCEPT TO PHYSICAL PRODUCT</p>
            <h1>Product Design &amp; Rapid R&amp;D<span>.</span></h1>
          </Reveal>
          <Reveal delay={0.12}>
            <DesignVisual type="hero" label="Product design / CAD engineering" code="3D CAD · FINITE ELEMENT ANALYSIS · PROTOTYPING" />
          </Reveal>
        </section>

        <section className="fab-overview">
          <div className="fab-wrap fab-overview-grid">
            <Reveal><p className="fab-kicker">OVERVIEW</p></Reveal>
            <div>
              <Reveal>
                <h2>Translating concepts to physical products through finite element analysis, 3D CAD modeling, and rapid physical prototyping.</h2>
              </Reveal>
              <Reveal delay={0.1} className="fab-overview-copy">
                <p>Transforming napkin sketches and client briefs into fully functioning physical prototypes. We combine 3D CAD modeling, finite element analysis (FEA), and iterative prototyping to refine products for commercial production.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="capabilities-section fab-wrap">
          <Reveal>
            <p className="fab-kicker">CAPABILITIES</p>
            <h2>What this covers<span>.</span></h2>
          </Reveal>
          <div className="capabilities-grid">
            {capabilities.map(([no, title, desc], i) => (
              <Reveal className="capability-card" delay={i * 0.07} key={no}>
                <span>{no}</span><h3>{title}</h3><p>{desc}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="products-section" aria-label="Product design services">
          {products.map((item, i) => (
            <article className={`product-row ${i % 2 ? "product-row-flip" : ""}`} key={item.id}>
              <Reveal className="product-copy">
                <div className="product-meta"><span>{item.id} / 03</span><span>PRODUCT DESIGN &amp; RAPID R&amp;D</span></div>
                <h2>{item.title}</h2>
                <p>{item.desc}</p>
                <a className="product-link" href="/#contact">Learn more <span><FiArrowRight /></span></a>
              </Reveal>
              <Reveal className="product-image" delay={0.1}>
                <DesignVisual type={item.type} label={item.title} code={item.code} />
              </Reveal>
            </article>
          ))}
        </section>

        <section className="related-section">
          <div className="fab-wrap">
            <div className="related-heading">
              <Reveal><p className="fab-kicker">EXPLORE OUR EXPERTISE</p><h2>More solutions<span>.</span></h2></Reveal>
              <div className="related-controls">
                <button aria-label="Previous solutions" onClick={() => setSlide((slide - 1 + related.length) % related.length)}><FiChevronLeft /></button>
                <button aria-label="Next solutions" onClick={() => setSlide((slide + 1) % related.length)}><FiChevronRight /></button>
              </div>
            </div>
            <div className="related-grid">
              {visible.map((item, i) => (
                <Reveal className="related-card" delay={i * 0.07} key={item.type}>
                  <a href={item.href}>
                    <DesignVisual type={item.type} label={item.title} code="RELATED SOLUTION" />
                    <div className="related-card-copy"><h3>{item.title}</h3><p>{item.desc}</p><span>EXPLORE <FiArrowUpRight /></span></div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="fab-contact-band">
          <div className="fab-wrap fab-contact-inner">
            <div>
              <p className="fab-kicker">HAVE AN IDEA TO DEVELOP?</p>
              <h2>Let’s make it<br /><span>real.</span></h2>
              <p>Bring us your concept, sketch or engineering challenge. We can help develop, test and refine it into a product ready for manufacture.</p>
            </div>
            <a className="fab-button" href="/#contact">START A PROJECT <FiArrowUpRight /></a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
