"use client";

import {
  FiArrowUpRight,
} from "react-icons/fi";
import Reveal from "@/_components/effects/Reveal";
import Header from "@/_components/headers/Header";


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


    </>
  );
}
