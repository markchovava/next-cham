"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import {
    FiArrowUpRight,
    FiArrowRight,
    FiChevronLeft,
    FiChevronRight,
} from "react-icons/fi";
import Header from "@/_components/headers/Header";
import Reveal from "@/_components/effects/Reveal";
import { SOLUTIONSDATA } from "@/_data/SOLUTIONSDATA";
import ProjectVisual from "@/_components/sections/ProjectVisual";



export default function Page() {
    const params = useParams();
    const slug = typeof params?.slug === "string" ? params.slug : SOLUTIONSDATA[0].slug;

    const solution =
        SOLUTIONSDATA.find((item) => item.slug === slug) ?? SOLUTIONSDATA[0];

    const related = SOLUTIONSDATA.filter((item) => item.slug !== solution.slug);
    const [slide, setSlide] = useState(0);
    const visible = [0, 1, 2].map(
        (offset) => related[(slide + offset) % related.length]
    );

    const totalItems = String(solution.items.length).padStart(2, "0");

    return (
        <>
            <Header />
            <main className={`fabrication-page ${solution.visual}-page`}>
                <section className="fab-hero fab-wrap">
                    <div className="fab-breadcrumb">
                        <a href="/">HOME</a>
                        <span>/</span>
                        <span>SOLUTIONS</span>
                        <span>/</span>
                        <span>{solution.title.toUpperCase()}</span>
                    </div>
                    <Reveal>
                        <p className="fab-eyebrow">
                            <i />
                            {solution.tag}
                        </p>
                        <h1>
                            {solution.title}
                            <span>.</span>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.12}>
                        <ProjectVisual
                            type={`hero-${solution.visual}`}
                            label={`${solution.title} / ${solution.short}`}
                            code={solution.capabilities
                                .slice(0, 3)
                                .map((cap) => cap.title.toUpperCase())
                                .join(" · ")}
                        />
                    </Reveal>
                </section>

                <section className="fab-overview">
                    <div className="fab-wrap fab-overview-grid">
                        <Reveal>
                            <p className="fab-kicker">OVERVIEW</p>
                        </Reveal>
                        <div>
                            <Reveal>
                                <h2>{solution.overview.headline}</h2>
                            </Reveal>
                            <Reveal delay={0.1} className="fab-overview-copy">
                                <p>{solution.overview.description}</p>
                            </Reveal>
                        </div>
                    </div>
                </section>

                <section className="capabilities-section fab-wrap">
                    <Reveal>
                        <p className="fab-kicker">CAPABILITIES</p>
                        <h2>
                            What this covers<span>.</span>
                        </h2>
                    </Reveal>
                    <div className="capabilities-grid">
                        {solution.capabilities.map((cap, i) => {
                            const no = String(i + 1).padStart(2, "0");
                            return (
                                <Reveal className="capability-card" delay={i * 0.07} key={no}>
                                    <span>{no}</span>
                                    <h3>{cap.title}</h3>
                                    <p>{cap.description}</p>
                                </Reveal>
                            );
                        })}
                    </div>
                </section>

                <section
                    className="products-section"
                    aria-label={`${solution.title} solutions`}
                >
                    {solution.items.map((item, i) => {
                        const itemNo = String(i + 1).padStart(2, "0");
                        return (
                            <article
                                className={`product-row ${i % 2 ? "product-row-flip" : ""}`}
                                key={item.title}
                            >
                                <Reveal className="product-copy">
                                    <div className="product-meta">
                                        <span>
                                            {itemNo} / {totalItems}
                                        </span>
                                        <span>{solution.title.toUpperCase()}</span>
                                    </div>
                                    <h2>{item.title}</h2>
                                    <p>{item.description}</p>
                                    <a className="product-link" href="/#contact">
                                        {item.cta || "Learn more"}{" "}
                                        <span>
                                            <FiArrowRight />
                                        </span>
                                    </a>
                                </Reveal>
                                <Reveal className="product-image" delay={0.1}>
                                    <ProjectVisual
                                        type={solution.visual}
                                        label={item.title}
                                        code={solution.tag}
                                    />
                                </Reveal>
                            </article>
                        );
                    })}
                </section>

                <section className="related-section">
                    <div className="fab-wrap">
                        <div className="related-heading">
                            <Reveal>
                                <p className="fab-kicker">EXPLORE OUR EXPERTISE</p>
                                <h2>
                                    More solutions<span>.</span>
                                </h2>
                            </Reveal>
                            <div className="related-controls">
                                <button
                                    aria-label="Previous solutions"
                                    onClick={() =>
                                        setSlide((slide - 1 + related.length) % related.length)
                                    }
                                >
                                    <FiChevronLeft />
                                </button>
                                <button
                                    aria-label="Next solutions"
                                    onClick={() => setSlide((slide + 1) % related.length)}
                                >
                                    <FiChevronRight />
                                </button>
                            </div>
                        </div>
                        <div className="related-grid">
                            {visible.map((item, i) => (
                                <Reveal
                                    className="related-card"
                                    delay={i * 0.07}
                                    key={item.slug}
                                >
                                    <a href={item.href}>
                                        <ProjectVisual
                                            type={item.visual}
                                            label={item.title}
                                            code="RELATED SOLUTION"
                                        />
                                        <div className="related-card-copy">
                                            <h3>{item.title}</h3>
                                            <p>{item.desc}</p>
                                            <span>
                                                EXPLORE <FiArrowUpRight />
                                            </span>
                                        </div>
                                    </a>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="fab-contact-band">
                    <div className="fab-wrap fab-contact-inner">
                        <div>
                            <p className="fab-kicker">HAVE A PROJECT REQUIREMENT?</p>
                            <h2>
                                Let’s build
                                <br />
                                <span>what’s possible.</span>
                            </h2>
                            <p>
                                Talk to our team about your {solution.short.toLowerCase()}{" "}
                                requirements. We’ll help shape a practical solution for your
                                operation.
                            </p>
                        </div>
                        <a className="fab-button" href="/#contact">
                            START A PROJECT <FiArrowUpRight />
                        </a>
                    </div>
                </section>
            </main>
        </>
    );
}
