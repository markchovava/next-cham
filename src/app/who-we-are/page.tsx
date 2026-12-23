"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import Header from "@/_components/headers/Header";
import Reveal from "@/_components/effects/Reveal";
import TeamSection from "@/_components/sections/TeamSection";
import CTASection from "@/_components/sections/CTASection";



const values = [
  ["01", "Innovation", "Designing and delivering cutting-edge engineering products tailored to client needs."],
  ["02", "Integrity & Quality", "Upholding strict professionalism, honesty, and high-quality workmanship in everything we build."],
  ["03", "Safety & Excellence", "Ensuring safe operations and striving for operational excellence across fabrication and installations."],
  ["04", "Customer Satisfaction", "Providing exceptional services, timely delivery, and professional after-sales support."],
];








function PortraitPlaceholder({ initials, tone, name }: { initials: string; tone: string; name: string }) {
  return <div className={`portrait-placeholder ${tone}`} role="img" aria-label={`${name} portrait placeholder`}><div className="portrait-ring" /><span>{initials}</span><small>PORTRAIT IMAGE</small></div>;
}

export default function Page() {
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
      <section className="about-hero fab-wrap">
        <div className="about-breadcrumb">
          <a href="/">HOME</a><span>/</span><span>WHO WE ARE</span></div>
        <Reveal><p className="about-eyebrow"><span /> THE PEOPLE & PURPOSE BEHIND THE WORK</p><h1>Who we are<span>.</span></h1></Reveal>
        <Reveal delay={.12} className="about-office-image">
          <Image src="/media/office-building.jpg"
            alt="CHARMTEQ office and reception — image from supplied design reference"
            fill priority
            sizes="(max-width: 800px) 100vw, 85vw" />
        </Reveal>
      </section>

      <section className="about-overview">
        <div className="fab-wrap overview-grid"><Reveal><p className="about-kicker">OVERVIEW</p></Reveal><div><Reveal><h2>We push the boundaries of <span>engineering.</span></h2></Reveal><Reveal delay={.1} className="overview-copy"><p>Established in 2025 with a team of 26 people and based at 2 Park Road, Suburbs, Bulawayo, Zimbabwe, CHARMTEQ Engineering originated as Cham Engineering & Projects (Pty) Ltd in South Africa in 2020, before being incorporated in Zimbabwe.</p><p>Our vision is to become Zimbabwe’s leading engineering and innovation company, delivering world-class manufacturing, fabrication, agricultural technologies and smart engineering solutions that transform industries across Africa.</p></Reveal></div></div>
      </section>

      <section className="about-stats" id="about-stats"><div className="fab-wrap stats-grid">{[{ n: stats[0], label: "PEOPLE ON THE TEAM" }, { n: stats[1], label: "ENGINEERING SERVICES" }, { n: stats[2], label: "CAPABILITY AREAS" }].map((item, i) => <Reveal key={item.label} delay={i * .08}><p className="stats-number">{String(item.n).padStart(2, "0")}</p><p className="stats-label">{item.label}</p></Reveal>)}</div></section>

      <section className="values-section fab-wrap"><Reveal>
        <p className="about-kicker">
          OUR PRINCIPLES
        </p>
        <h2>
          What we hold to<span>.</span>
        </h2>
      </Reveal>
        <div className="values-grid">
          {values.map(([no, title, desc], i) =>
            <Reveal className="value-card" delay={i * .07} key={no}>
              <span className="value-number">{no}</span>
              <h3>{title}</h3><p>{desc}</p></Reveal>)}
        </div>
      </section>


      <TeamSection />

      <section className="partner-section">
        <div className="fab-wrap partner-grid">
          <Reveal>
            <p className="about-kicker">
              LET'S BUILD SOMETHING MEANINGFUL</p><h2>Partner with us<span>.</span>
            </h2><p>Explore how we can solve your engineering and manufacturing challenges.
            </p><a className="partner-button" href="/contact">
              START A CONVERSATION <FiArrowUpRight /></a>
          </Reveal>
          <Reveal delay={.12}>
            <div className="partner-image">
              <div className="partner-image-grid" />
              <Image
                src="/media/office.jpg"
                alt={`portrait`}
                fill
                className="object-cover object-top"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTASection */}
      <CTASection />

    </main>


  </>;
}
