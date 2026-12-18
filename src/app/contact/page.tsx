"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  FiArrowUpRight,
  FiMenu,
  FiX,
  FiMapPin,
  FiPhone,
  FiMail,
} from "react-icons/fi";
import { NAVDATA } from "@/_data/NAVDATA";
import Reveal from "@/_components/effects/Reveal";
import "../solutions/steel-and-industrial-fabrication/fabrication.css";
import "./contact.css";

const navItems = NAVDATA;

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
            <a key={label} href={href} className={label === "Contact" ? "active" : ""}>{label}</a>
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
          <p>
            We push the boundaries of engineering, making decarbonisation for the
            hardest-to-abate sectors a reality. From agri technology to mining,
            our groundbreaking electric mill and software technology delivers a
            better bottom line.
          </p>
        </div>
        <div className="footer-column">
          <h4>SOLUTIONS</h4>
          <a href="/solutions/steel-and-industrial-fabrication">Steel &amp; Industrial Fabrication</a>
          <a href="/solutions/heavy-engineering">Heavy Engineering</a>
          <a href="/solutions/agricultural-engineering">Agricultural Engineering</a>
          <a href="/solutions/product-design-and-rapid-rd">Product Design &amp; Rapid R&amp;D</a>
          <a href="/solutions/smart-technology-and-podiums">Smart Technology &amp; Podiums</a>
          <a href="/#site">Site Commissioning &amp; Support</a>
        </div>
        <div className="footer-column">
          <h4>COMPANY</h4>
          <a href="/who-we-are">Who we are</a>
          <a href="/founder">Founder</a>
          <a href="/news">News</a>
          <a href="/contact">Contact &amp; RFQ</a>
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
        <span>2 Park Road, Suburbs, Bulawayo, Zimbabwe | Tel: +263 292 332117 / +263 779 831 688 | Email: info@charmteq.com</span>
        <a href="https://hakili.co.zw/" target="_blank" rel="noreferrer">Made by <strong>hakili.co.zw</strong></a>
      </div>
    </footer>
  );
}

function ContactVisual() {
  return (
    <div className="fabrication-visual contact-visual visual-site" role="img" aria-label="Engineering site work image placeholder">
      <div className="visual-grid" />
      <div className="visual-frame" />
      <div className="visual-frame frame-b" />
      <div className="visual-beam" />
      <div className="visual-glow" />
      <div className="visual-caption">
        <span>CHARMTEQ / FIELD OPERATIONS</span>
        <strong>Engineering on site.</strong>
        <small>PROJECT PHOTOGRAPH PLACEHOLDER · BULAWAYO</small>
      </div>
      <span className="visual-corner">CQ—SITE</span>
      <span className="contact-visual-tag">2 Park Road · Bulawayo</span>
    </div>
  );
}

export default function ContactPage() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const organisation = String(form.get("organisation") || "Not provided");
    const email = String(form.get("email") || "");
    const phone = String(form.get("phone") || "Not provided");
    const brief = String(form.get("brief") || "");
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nOrganisation: ${organisation}\nEmail: ${email}\nPhone: ${phone}\n\nProject brief:\n${brief}`
    );
    window.location.href = `mailto:info@charmteq.com?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <Header />
      <main className="fabrication-page contact-page">
        <section className="contact-hero fab-wrap">
          <div className="fab-breadcrumb">
            <a href="/">HOME</a><span>/</span><span>CONTACT</span>
          </div>
          <Reveal>
            <h1>Tell us the problem. We’ll<br className="contact-title-break" /> build the solution.</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="contact-intro">
              Send the constraint, the operating environment and the duty cycle.
              We’ll come back with an approach, a build route and a realistic timeline.
            </p>
          </Reveal>
        </section>

        <section className="contact-content">
          <div className="fab-wrap contact-layout">
            <Reveal className="contact-form-wrap">
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>
                  <span>YOUR NAME</span>
                  <input name="name" type="text" autoComplete="name" required />
                </label>
                <label>
                  <span>ORGANISATION</span>
                  <input name="organisation" type="text" autoComplete="organization" />
                  <small>Optional — helps us understand the operating context.</small>
                </label>
                <label>
                  <span>EMAIL</span>
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label>
                  <span>PHONE</span>
                  <input name="phone" type="tel" autoComplete="tel" />
                  <small>Optional.</small>
                </label>
                <label>
                  <span>WHAT DO YOU NEED BUILT?</span>
                  <textarea name="brief" rows={4} required />
                  <small>The problem, the environment it operates in, and any constraints you already know.</small>
                </label>
                <button className="contact-submit" type="submit">SEND ENQUIRY <FiArrowUpRight /></button>
              </form>
            </Reveal>

            <Reveal className="contact-details" delay={0.12}>
              <div className="contact-detail">
                <h2>COMPANY</h2>
                <p>CHARMTEQ ENGINEERING (Private) Limited</p>
              </div>
              <div className="contact-detail">
                <h2>ADDRESS</h2>
                <p>2 Park Road, Suburbs, Bulawayo, Zimbabwe</p>
              </div>
              <div className="contact-detail">
                <h2>TELEPHONE</h2>
                <p><a href="tel:+263292332117">+263 292 332117</a><a href="tel:+263779831688">+263 779 831 688</a></p>
              </div>
              <div className="contact-detail">
                <h2>EMAIL</h2>
                <p><a href="mailto:info@charmteq.com">info@charmteq.com</a></p>
              </div>
              <div className="contact-detail contact-promise">
                <h2>INDUSTRIAL PROMISE</h2>
                <p>“We are committed to using engineering, innovation and technology to solve practical problems, create employment, develop young innovators, and contribute to Zimbabwe’s industrial growth.”</p>
              </div>
              <ContactVisual />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
