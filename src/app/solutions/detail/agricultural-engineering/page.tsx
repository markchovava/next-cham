"use client";

import { useState } from "react";
import {
  FiArrowUpRight, FiArrowRight, FiMenu, FiX,
  FiChevronLeft, FiChevronRight
} from "react-icons/fi";
import { NAVDATA } from "@/_data/NAVDATA";
import Header from "@/_components/headers/Header";
import Reveal from "@/_components/effects/Reveal";
import { AGRI_CAPABILITIESDATA, AGRI_PRODUCTSDATA, AGRI_RELATEDDATA } from "@/_data/AGRIENGINEERINGDATA";




const capabilities = AGRI_CAPABILITIESDATA;
const products = AGRI_PRODUCTSDATA;
const related = AGRI_RELATEDDATA;






function ProjectVisual({ type, label, code }: { type: string; label: string; code: string }) {
  return (
    <div
      className={`fabrication-visual agri-visual visual-${type}`}
      role="img"
      aria-label={`${label} image placeholder`}>
      <div
        className="visual-grid" />
      <div className="visual-frame frame-a" />
      <div className="visual-frame frame-b" />
      <div className="visual-beam" />
      <div className="visual-glow" />
      <div className="visual-caption">
        <span>CHARMTEQ / PROJECT VISUAL</span>
        <strong>{label}</strong>
        <small>PHOTOGRAPH PLACEHOLDER · {code}</small>
      </div>
      <span className="visual-corner">
        CQ—{type.slice(0, 2).toUpperCase()}
      </span>
    </div>
  );
}


export default function Page() {
  const [slide, setSlide] = useState(0);
  const visible = [0, 1, 2].map(offset => related[(slide + offset) % related.length]);
  return <>
    <Header />
    <main className="fabrication-page agricultural-page">
      <section className="fab-hero fab-wrap"><div className="fab-breadcrumb"><a href="/">HOME</a><span>/</span><span>SOLUTIONS</span><span>/</span><span>AGRICULTURAL ENGINEERING</span></div>
        <Reveal>
          <p className="fab-eyebrow">
            <i />
            ENGINEERED FOR AFRICA
          </p>
          <h1>Agricultural Engineering
            <span>.</span>
          </h1>
        </Reveal>
        <Reveal delay={.12}>
          <ProjectVisual
            type="hero-agri"
            label="Agricultural engineering / mobile pumping" code="WATER HANDLING · PUMPING · FARM EQUIPMENT" />
        </Reveal>
      </section>
      <section className="fab-overview"><div className="fab-wrap fab-overview-grid"><Reveal><p className="fab-kicker">OVERVIEW</p></Reveal><div><Reveal><h2>Water handling, pumping solutions, trailers, and practical machinery built specifically to withstand rugged African farming environments.</h2></Reveal><Reveal delay={.1} className="fab-overview-copy"><p>Engineered specifically for African farm conditions. We build water handling systems, high-volume irrigation pumping trailers, crop haulage trailers, and custom farm implements.</p></Reveal></div></div></section>
      <section className="capabilities-section fab-wrap"><Reveal><p className="fab-kicker">CAPABILITIES</p><h2>What this covers<span>.</span></h2></Reveal><div className="capabilities-grid">{capabilities.map(([no, title, desc], i) => <Reveal className="capability-card" delay={i * .07} key={no}><span>{no}</span><h3>{title}</h3><p>{desc}</p></Reveal>)}</div></section>
      <section className="products-section" aria-label="Agricultural engineering solutions">{products.map((item, i) => <article className={`product-row ${i % 2 ? "product-row-flip" : ""}`} key={item.id}><Reveal className="product-copy"><div className="product-meta"><span>{item.id} / 04</span><span>AGRICULTURAL ENGINEERING</span></div><h2>{item.title}</h2><p>{item.desc}</p><a className="product-link" href="/#contact">Learn more <span><FiArrowRight /></span></a></Reveal><Reveal className="product-image" delay={.1}><ProjectVisual type={item.type} label={item.title} code={item.code} /></Reveal></article>)}</section>
      <section className="related-section"><div className="fab-wrap"><div className="related-heading"><Reveal><p className="fab-kicker">EXPLORE OUR EXPERTISE</p><h2>More solutions<span>.</span></h2></Reveal><div className="related-controls"><button aria-label="Previous solutions" onClick={() => setSlide((slide - 1 + related.length) % related.length)}><FiChevronLeft /></button><button aria-label="Next solutions" onClick={() => setSlide((slide + 1) % related.length)}><FiChevronRight /></button></div></div><div className="related-grid">{visible.map((item, i) => <Reveal className="related-card" delay={i * .07} key={item.type}><a href={item.href}><ProjectVisual type={item.type} label={item.title} code="RELATED SOLUTION" /><div className="related-card-copy"><h3>{item.title}</h3><p>{item.desc}</p><span>EXPLORE <FiArrowUpRight /></span></div></a></Reveal>)}</div></div></section>
      <section className="fab-contact-band"><div className="fab-wrap fab-contact-inner"><div><p className="fab-kicker">HAVE A FARMING REQUIREMENT?</p><h2>Let’s grow<br /><span>what’s possible.</span></h2><p>Talk to our team about a water, irrigation, haulage or farm equipment requirement. We’ll help shape a practical solution for your operation.</p></div><a className="fab-button" href="/#contact">START A PROJECT <FiArrowUpRight /></a></div></section>
    </main>
  </>;
}
