"use client";

import { useState } from "react";
import { FiArrowUpRight, FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Reveal from "@/_components/effects/Reveal";
import Header from "@/_components/headers/Header";



const capabilities = [
  ["01", "Custom Steel Frames", "Custom structural steel frames, gantries, and industrial platforms."],
  ["02", "Industrial Containers", "Municipal skip bins, waste handling containers, and reinforced hoppers."],
  ["03", "Precision CNC Cutting", "Precision CNC plasma profile cutting and heavy plate bending."],
  ["04", "Certified Welding", "Certified high-tensile GMAW and SMAW structural welding."],
];

const products = [
  { id: "01", title: "Structural Steel Frames", desc: "Heavy structural steel frames, gantries, platforms, and plant access walkways.", type: "frames", code: "STRUCTURAL / STEEL" },
  { id: "02", title: "Waste Containers", desc: "Industrial skip bins, waste skips, and reinforced hoppers.", type: "containers", code: "INDUSTRIAL / CONTAINMENT" },
  { id: "03", title: "Tipping Bodies", desc: "Side and rear tipping trailer bodies and modified ISO shipping containers.", type: "tipping", code: "TRANSPORT / FABRICATION" },
  { id: "04", title: "Security Structures", desc: "Heavy-duty security barriers, gates, material handling chutes, hoppers, and custom manifolds.", type: "security", code: "SECURITY / STRUCTURES" },
];

const related = [
  { title: "Heavy Engineering", href: "/solutions/heavy-engineering", type: "heavy", desc: "Industrial machinery and heavy-duty engineering." },
  { title: "Agricultural Engineering", href: "/solutions/agricultural-engineering", type: "agri", desc: "Practical equipment for productive agriculture." },
  { title: "Product Design & Rapid R&D", href: "/solutions/product-design-and-rapid-rd", type: "design", desc: "From technical concept to tested prototype." },
  { title: "Smart Technology & Podiums", href: "/solutions/smart-technology-and-podiums", type: "smart", desc: "Integrated technology and bespoke podium systems." },
  { title: "Site Commissioning & Support", href: "/#site", type: "site", desc: "Installation, commissioning and ongoing support." },
];



function ProjectVisual({ type, label, code }: { type: string; label: string; code: string }) {
  return <div className={`fabrication-visual visual-${type}`} role="img" aria-label={`${label} project image placeholder`}>
    <div className="visual-grid" /><div className="visual-frame frame-a" /><div className="visual-frame frame-b" /><div className="visual-beam" /><div className="visual-glow" />
    <div className="visual-caption"><span>CHARMTEQ / PROJECT VISUAL</span><strong>{label}</strong><small>PHOTOGRAPH PLACEHOLDER · {code}</small></div>
    <span className="visual-corner">CQ—{type.slice(0, 2).toUpperCase()}</span>
  </div>;
}

export default function Page() {
  const [slide, setSlide] = useState(0);
  const visible = [0, 1, 2].map(offset => related[(slide + offset) % related.length]);
  return <>
    <Header />
    <main className="fabrication-page">
      <section className="fab-hero fab-wrap">
        <div className="fab-breadcrumb"><a href="/">HOME</a><span>/</span><span>SOLUTIONS</span><span>/</span><span>STEEL & INDUSTRIAL FABRICATION</span></div>
        <Reveal><p className="fab-eyebrow"><i /> DESIGN · FABRICATE · DELIVER</p><h1>Steel & Industrial<br />Fabrication<span>.</span></h1></Reveal>
        <Reveal delay={.12}><ProjectVisual type="hero" label="Industrial fabrication in action" code="WELDING / FABRICATION" /></Reveal>
      </section>

      <section className="fab-overview"><div className="fab-wrap fab-overview-grid"><Reveal><p className="fab-kicker">OVERVIEW</p></Reveal><div><Reveal><h2>Custom structural steelwork, containers, skip bins, trailers, and specialized equipment for industrial operations built to global engineering standards.</h2></Reveal><Reveal delay={.1} className="fab-overview-copy"><p>From structural steel skeletons to custom storage containers, skip bins, and heavy-duty tipping trailers, our fabrication shop builds with industrial-grade precision and rigorous weld inspection.</p></Reveal></div></div></section>

      <section className="capabilities-section fab-wrap"><Reveal><p className="fab-kicker">CAPABILITIES</p><h2>What this covers<span>.</span></h2></Reveal><div className="capabilities-grid">{capabilities.map(([no, title, desc], i) => <Reveal className="capability-card" delay={i * .07} key={no}><span>{no}</span><h3>{title}</h3><p>{desc}</p></Reveal>)}</div></section>

      <section className="products-section">{products.map((item, i) => <article className={`product-row ${i % 2 ? "product-row-flip" : ""}`} key={item.id}><Reveal className="product-copy"><div className="product-meta"><span>{item.id} / 04</span><span>FABRICATION CAPABILITY</span></div><h2>{item.title}</h2><p>{item.desc}</p><a className="product-link" href="/#contact">Learn more <span><FiArrowRight /></span></a></Reveal><Reveal className="product-image" delay={.1}><ProjectVisual type={item.type} label={item.title} code={item.code} /></Reveal></article>)}</section>

      <section className="related-section"><div className="fab-wrap"><div className="related-heading"><Reveal><p className="fab-kicker">EXPLORE OUR EXPERTISE</p><h2>More solutions<span>.</span></h2></Reveal><div className="related-controls"><button aria-label="Previous solutions" onClick={() => setSlide((slide - 1 + related.length) % related.length)}><FiChevronLeft /></button><button aria-label="Next solutions" onClick={() => setSlide((slide + 1) % related.length)}><FiChevronRight /></button></div></div><div className="related-grid">{visible.map((item, i) => <Reveal className="related-card" delay={i * .07} key={item.type}><a href={item.href}><ProjectVisual type={item.type} label={item.title} code="RELATED SOLUTION" /><div className="related-card-copy"><h3>{item.title}</h3><p>{item.desc}</p><span>EXPLORE <FiArrowUpRight /></span></div></a></Reveal>)}</div></div></section>

      <section className="fab-contact-band"><div className="fab-wrap fab-contact-inner"><div><p className="fab-kicker">HAVE A REQUIREMENT?</p><h2>Let’s build<br /><span>what you need.</span></h2><p>Talk to our team about a custom fabrication project, a production run or an industrial solution built around your operation.</p></div><a className="fab-button" href="/#contact">START A PROJECT <FiArrowUpRight /></a></div></section>
    </main>


  </>;
}
