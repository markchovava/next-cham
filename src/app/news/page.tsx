"use client";

import {
  FiArrowUpRight,
} from "react-icons/fi";
import Reveal from "@/_components/effects/Reveal";
import Header from "@/_components/headers/Header";
import { NEWSDATA } from "@/_data/NEWSDATA";


const articles = NEWSDATA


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


export default function Page() {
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
