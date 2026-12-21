"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";
import { DIRECTORSDATA } from "@/_data/DIRECTORSDATA";
import Header from "@/_components/headers/Header";



const values = [
  ["01", "Innovation", "Designing and delivering cutting-edge engineering products tailored to client needs."],
  ["02", "Integrity & Quality", "Upholding strict professionalism, honesty, and high-quality workmanship in everything we build."],
  ["03", "Safety & Excellence", "Ensuring safe operations and striving for operational excellence across fabrication and installations."],
  ["04", "Customer Satisfaction", "Providing exceptional services, timely delivery, and professional after-sales support."],
];

const directors = DIRECTORSDATA;

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: .7, delay, ease: [0.22, 1, .36, 1] }}>{children}</motion.div>;
}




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
        <div className="about-breadcrumb"><a href="/">HOME</a><span>/</span><span>WHO WE ARE</span></div>
        <Reveal><p className="about-eyebrow"><span /> THE PEOPLE & PURPOSE BEHIND THE WORK</p><h1>Who we are<span>.</span></h1></Reveal>
        <Reveal delay={.12} className="about-office-image"><Image src="/images/who-office-hero.jpg" alt="CHARMTEQ office and reception — image from supplied design reference" fill priority sizes="(max-width: 800px) 100vw, 85vw" /></Reveal>
      </section>

      <section className="about-overview">
        <div className="fab-wrap overview-grid"><Reveal><p className="about-kicker">OVERVIEW</p></Reveal><div><Reveal><h2>We push the boundaries of <span>engineering.</span></h2></Reveal><Reveal delay={.1} className="overview-copy"><p>Established in 2025 with a team of 26 people and based at 2 Park Road, Suburbs, Bulawayo, Zimbabwe, CHARMTEQ Engineering originated as Cham Engineering & Projects (Pty) Ltd in South Africa in 2020, before being incorporated in Zimbabwe.</p><p>Our vision is to become Zimbabwe’s leading engineering and innovation company, delivering world-class manufacturing, fabrication, agricultural technologies and smart engineering solutions that transform industries across Africa.</p></Reveal></div></div>
      </section>

      <section className="about-stats" id="about-stats"><div className="fab-wrap stats-grid">{[{ n: stats[0], label: "PEOPLE ON THE TEAM" }, { n: stats[1], label: "ENGINEERING SERVICES" }, { n: stats[2], label: "CAPABILITY AREAS" }].map((item, i) => <Reveal key={item.label} delay={i * .08}><p className="stats-number">{String(item.n).padStart(2, "0")}</p><p className="stats-label">{item.label}</p></Reveal>)}</div></section>

      <section className="values-section fab-wrap"><Reveal><p className="about-kicker">OUR PRINCIPLES</p><h2>What we hold to<span>.</span></h2></Reveal><div className="values-grid">{values.map(([no, title, desc], i) => <Reveal className="value-card" delay={i * .07} key={no}><span className="value-number">{no}</span><h3>{title}</h3><p>{desc}</p></Reveal>)}</div></section>

      <section className="leadership-section fab-wrap"><Reveal><p className="about-kicker">LEADERSHIP</p><h2>Executive Leadership<span>.</span></h2></Reveal>
        <Reveal className="ceo-card" delay={.1}><div className="ceo-portrait"><PortraitPlaceholder initials="CM" tone="executive" name="Eng Chamunorwa Madakadze" /></div><div className="ceo-copy"><p className="about-kicker">EXECUTIVE LEADERSHIP & FOUNDER</p><h3>Eng Chamunorwa Madakadze</h3><p className="ceo-role">Founder & Managing Director / Chief Executive Officer</p><p>Leading CHARMTEQ’s vision to transform industrial fabrication, heavy machinery manufacturing, agricultural innovation and smart engineering systems across Africa.</p><a href="/#contact" className="profile-link">VIEW PROFILE & ENQUIRE <FiArrowUpRight /></a></div></Reveal>
        <div className="board-heading"><p className="about-kicker">GOVERNANCE & STRATEGY</p><h3>Board & Executive Team</h3></div>
        <div className="directors-grid">{directors.map((person, i) => <Reveal className="director-card" delay={i * .06} key={person.initials}><PortraitPlaceholder initials={person.initials} tone={person.tone} name={person.name} /><div className="director-info"><h4>{person.name}</h4><p>{person.role}</p></div></Reveal>)}</div>
      </section>

      <section className="partner-section"><div className="fab-wrap partner-grid"><Reveal><p className="about-kicker">LET’S BUILD SOMETHING MEANINGFUL</p><h2>Partner with us<span>.</span></h2><p>Explore how we can solve your engineering and manufacturing challenges.</p><a className="partner-button" href="/#contact">START A CONVERSATION <FiArrowUpRight /></a></Reveal><Reveal delay={.12}><div className="partner-image"><div className="partner-image-grid" /><div className="partner-building"><span>CHARMTEQ</span><small>ENGINEERING / ZIMBABWE</small></div><p>OUR HOME IN BULAWAYO</p></div></Reveal></div></section>
    </main>


  </>;
}
