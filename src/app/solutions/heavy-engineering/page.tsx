"use client";


import { useState } from "react";
import { FiArrowUpRight, FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";

import Footer from "@/_components/footers/Footer";
import Reveal from "@/_components/effects/Reveal";
import Header from "@/_components/headers/Header";
import { HEAVY_CAPABILITIESDATA, HEAVY_PRODUCTSDATA, HEAVY_RELATEDDATA } from "@/_data/HEAVYENGINEERINGDATA";

const capabilities = HEAVY_CAPABILITIESDATA;

const products = HEAVY_PRODUCTSDATA

const related = HEAVY_RELATEDDATA;




function ProjectVisual({ type, label, code }: { type: string; label: string; code: string }) {
  return <div className={`fabrication-visual heavy-visual visual-${type}`} role="img" aria-label={`${label} image placeholder`}>
    <div className="visual-grid" /><div className="visual-frame frame-a" /><div className="visual-frame frame-b" /><div className="visual-beam" /><div className="visual-glow" />
    <div className="visual-caption"><span>CHARMTEQ / PROJECT VISUAL</span><strong>{label}</strong><small>PHOTOGRAPH PLACEHOLDER · {code}</small></div>
    <span className="visual-corner">CQ—{type.slice(0, 2).toUpperCase()}</span>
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
        <Reveal><p className="fab-eyebrow"><i /> ENGINEER · MACHINE · REBUILD</p><h1>Heavy Engineering<span>.</span></h1></Reveal>
        <Reveal delay={.12}><ProjectVisual type="hero-heavy" label="Heavy engineering / grinding mill assembly" code="GRINDING MILL · TRUNNIONS · MACHINED BASE" /></Reveal>
      </section>

      <section className="fab-overview"><div className="fab-wrap fab-overview-grid"><Reveal><p className="fab-kicker">OVERVIEW</p></Reveal><div><Reveal><h2>Large-scale assemblies, municipal equipment, mining-related work, and industrial-grade components engineered for extreme durability.</h2></Reveal><Reveal delay={.1} className="fab-overview-copy"><p>Design, machining, and full fabrication of heavy rotating mining machinery, trunnions, shell bodies, drive gears, and heavy fabricated sub-bases. Built to operate continuously under demanding duty cycles.</p></Reveal></div></div></section>

      <section className="capabilities-section fab-wrap"><Reveal><p className="fab-kicker">CAPABILITIES</p><h2>What this covers<span>.</span></h2></Reveal><div className="capabilities-grid">{capabilities.map(([no, title, desc], i) => <Reveal className="capability-card" delay={i * .07} key={no}><span>{no}</span><h3>{title}</h3><p>{desc}</p></Reveal>)}</div></section>

      <section className="products-section" aria-label="Heavy engineering solutions">{products.map((item, i) => <article className={`product-row ${i % 2 ? "product-row-flip" : ""}`} key={item.id}><Reveal className="product-copy"><div className="product-meta"><span>{item.id} / 04</span><span>HEAVY ENGINEERING</span></div><h2>{item.title}</h2><p>{item.desc}</p><a className="product-link" href="/#contact">Learn more <span><FiArrowRight /></span></a></Reveal><Reveal className="product-image" delay={.1}><ProjectVisual type={item.type} label={item.title} code={item.code} /></Reveal></article>)}</section>

      <section className="related-section"><div className="fab-wrap"><div className="related-heading"><Reveal><p className="fab-kicker">EXPLORE OUR EXPERTISE</p><h2>More solutions<span>.</span></h2></Reveal><div className="related-controls"><button aria-label="Previous solutions" onClick={() => setSlide((slide - 1 + related.length) % related.length)}><FiChevronLeft /></button><button aria-label="Next solutions" onClick={() => setSlide((slide + 1) % related.length)}><FiChevronRight /></button></div></div><div className="related-grid">{visible.map((item, i) => <Reveal className="related-card" delay={i * .07} key={item.type}><a href={item.href}><ProjectVisual type={item.type} label={item.title} code="RELATED SOLUTION" /><div className="related-card-copy"><h3>{item.title}</h3><p>{item.desc}</p><span>EXPLORE <FiArrowUpRight /></span></div></a></Reveal>)}</div></div></section>

      <section className="fab-contact-band"><div className="fab-wrap fab-contact-inner"><div><p className="fab-kicker">HAVE A REQUIREMENT?</p><h2>Let’s engineer<br /><span>the heavy work.</span></h2><p>Talk to our team about a mining, municipal or industrial engineering requirement. We’ll help shape a durable solution around your operation.</p></div><a className="fab-button" href="/#contact">START A PROJECT <FiArrowUpRight /></a></div></section>
    </main>

    <Footer />

  </>;
}
