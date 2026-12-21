"use client";


import { useState } from "react";
import {
  FiArrowUpRight, FiArrowRight,
  FiChevronLeft, FiChevronRight,
} from "react-icons/fi";
import Header from "@/_components/headers/Header";
import Reveal from "@/_components/effects/Reveal";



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

export default function Page() {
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

    </>
  );
}
