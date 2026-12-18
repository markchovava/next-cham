"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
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
import "./news.css";

const navItems = NAVDATA;

const articles = [
  {
    slug: "clean-tech-electric-mill",
    category: "TECHNOLOGY",
    readTime: "4 MIN READ",
    title: "CHARMTEQ Pioneers New Clean Tech Electric Mill for Mining Sector",
    date: "12 January 2026",
    visualType: "heavy",
    visualLabel: "Clean tech electric mill",
    visualCode: "MINING / ELECTRIC MILL",
  },
  {
    slug: "cnc-profiling-steel-fabrication-bulawayo",
    category: "PROJECTS",
    readTime: "3 MIN READ",
    title: "Advanced CNC Profiling and Steel Fabrication Capacities Expand in Bulawayo",
    date: "20 January 2026",
    visualType: "frames",
    visualLabel: "CNC profiling & steel fabrication",
    visualCode: "CNC / STEEL FABRICATION",
  },
  {
    slug: "sustainable-agricultural-water-systems",
    category: "COMPANY",
    readTime: "5 MIN READ",
    title: "Sustainable Agricultural Water Systems Deployed in National Farming Schemes",
    date: "03 February 2026",
    visualType: "agri",
    visualLabel: "Agricultural water systems",
    visualCode: "AGRI / WATER SYSTEMS",
  },
  {
    slug: "3d-cad-modeling-fea-rd-process",
    category: "TECHNOLOGY",
    readTime: "4 MIN READ",
    title: "Iterative 3D CAD Modeling & FEA: The Core of Our Rapid R&D Process",
    date: "15 February 2026",
    visualType: "design",
    visualLabel: "3D CAD modelling & FEA",
    visualCode: "PRODUCT DESIGN / R&D",
  },
  {
    slug: "smart-presidential-podium-presentation",
    category: "PROJECTS",
    readTime: "6 MIN READ",
    title: "CHARMTEQ Presents Smart Presidential Podium to His Excellency President Mnangagwa",
    date: "26 February 2026",
    visualType: "smart",
    visualLabel: "Smart presidential podium",
    visualCode: "SMART TECHNOLOGY / PODIUM",
  },
  {
    slug: "on-site-rigging-alignment-commissioning",
    category: "COMPANY",
    readTime: "3 MIN READ",
    title: "On-Site Rigging, Alignment, and Commissioning: Our Commitment to Excellence",
    date: "05 March 2026",
    visualType: "site",
    visualLabel: "On-site rigging & commissioning",
    visualCode: "SITE SUPPORT / COMMISSIONING",
  },
];


function ProjectVisual({
  type,
  label,
  code,
}: {
  type: string;
  label: string;
  code: string;
}) {
  return (
    <div
      className={`news-image fabrication-visual visual-${type}`}
      role="img"
      aria-label={`${label} image placeholder`}
    >
      <div className="visual-grid" />
      <div className="visual-frame frame-a" />
      <div className="visual-frame frame-b" />
      <div className="visual-beam" />
      <div className="visual-glow" />
      <div className="visual-caption">
        <span>CHARMTEQ / PROJECT VISUAL</span>
        <strong>{label}</strong>
        <small>PHOTOGRAPH PLACEHOLDER · {code}</small>
      </div>
      <span className="visual-corner">CQ—{type.slice(0, 2).toUpperCase()}</span>
      <span className="news-image-arrow" aria-hidden="true">
        <FiArrowUpRight />
      </span>
    </div>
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
          <Image
            src="/images/logo.jpg"
            alt="CHARMTEQ Engineering"
            width={162}
            height={76}
            priority
          />
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className={label === "News" ? "active" : ""}
            >
              {label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="/#contact">
          Start a project <FiArrowUpRight />
        </a>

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
          <a key={label} href={href} onClick={() => setOpen(false)}>
            {label}<FiArrowUpRight />
          </a>
        ))}
        <a href="/#contact" onClick={() => setOpen(false)}>
          Start a project <FiArrowUpRight />
        </a>
      </motion.nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Image
            src="/images/logo.jpg"
            alt="CHARMTEQ Engineering"
            width={188}
            height={88}
          />
          <p>
            We push the boundaries of engineering, making decarbonisation for
            the hardest-to-abate sectors a reality. From agri technology to
            mining, our groundbreaking electric mill and software technology
            delivers a better bottom line.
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
          <a href="/who-we-are#leadership">Founder</a>
          <a href="/news">News</a>
          <a href="/#contact">Contact &amp; RFQ</a>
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
        <a href="https://hakili.co.zw/" target="_blank" rel="noreferrer">
          MADE BY HAKILI <FiArrowUpRight />
        </a>
      </div>
    </footer>
  );
}

export default function NewsPage() {
  return (
    <>
      <Header />

      <main className="news-page">
        <section className="news-hero fab-wrap">
          <div className="fab-breadcrumb">
            <a href="/">HOME</a>
            <span>/</span>
            <span>NEWS</span>
          </div>

          <Reveal>
            <p className="fab-eyebrow"><i /> ENGINEERING / PROJECTS / COMPANY</p>
            <h1>News &amp; stories<span>.</span></h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="news-intro">
              The latest updates, projects and ideas from CHARMTEQ Engineering.
              Discover the people, technology and work shaping what comes next.
            </p>
          </Reveal>
        </section>

        <section className="news-listing">
          <div className="fab-wrap">
            <div className="news-grid">
              {articles.map((article, index) => (
                <Reveal
                  className="news-card"
                  delay={index * 0.055}
                  key={article.slug}
                >
                  <a href={`/news/${article.slug}`} className="news-card-link">
                    <ProjectVisual
                      type={article.visualType}
                      label={article.visualLabel}
                      code={article.visualCode}
                    />

                    <div className="news-meta">
                      <span>{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2>{article.title}</h2>
                    <p className="news-date">{article.date}</p>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
