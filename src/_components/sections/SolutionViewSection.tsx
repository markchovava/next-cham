
"use client";

import { SOLUTIONSDATA } from "@/_data/SOLUTIONSDATA";
import { useState } from "react";
import Reveal from "../effects/Reveal";
import ProjectVisual from "./ProjectVisual";
import {
    FiArrowRight,
    FiArrowUpRight,
    FiChevronLeft,
    FiChevronRight,
} from "react-icons/fi";
import { SolutionInterface } from "@/_entity/SolutionEntity";
import Image from "next/image";





export default function SolutionViewSection({
    data,
}: {
    data: SolutionInterface;
}) {
    if (!data) return null;

    const related = SOLUTIONSDATA.filter(
        (item) => item.slug !== data.slug
    );

    const [slide, setSlide] = useState(0);

    const visible = [0, 1, 2].map(
        (offset) => related[(slide + offset) % related.length]
    );

    const totalItems = String(data.items.length).padStart(2, "0");

    // Use video when available, otherwise use the solution image.
    const hasVideo = Boolean(data.video?.trim());
    const hasImage = Boolean(data.image?.trim());

    return (
        <main className={`fabrication-page ${data.visual}-page`}>
            <section className="fab-hero fab-wrap">
                <div className="fab-breadcrumb">
                    <a href="/">HOME</a>
                    <span>/</span>
                    <span>SOLUTIONS</span>
                    <span>/</span>
                    <span>{data.title.toUpperCase()}</span>
                </div>

                <Reveal>
                    <p className="fab-eyebrow">
                        <i />
                        {data.tag}
                    </p>

                    <h1>
                        {data.title}
                        <span>.</span>
                    </h1>
                </Reveal>

                <Reveal delay={0.12}>
                    <div className="relative aspect-5/2 w-full overflow-hidden bg-slate-900">
                        {hasVideo ? (
                            <video
                                key={data.video}
                                className="absolute inset-0 h-full w-full object-cover"
                                src={data.video}
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="metadata"
                                poster={hasImage ? data.image : undefined}
                            />
                        ) : hasImage ? (
                            <Image
                                src={data.image}
                                alt={data.title}
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 1200px"
                                className="object-cover"
                            />
                        ) : (
                            <ProjectVisual
                                type={`hero-${data.visual}`}
                                label={`${data.title} / ${data.short}`}
                                code={data.capabilities
                                    .slice(0, 3)
                                    .map((cap) => cap.title.toUpperCase())
                                    .join(" · ")}
                            />
                        )}
                    </div>
                </Reveal>
            </section>

            <section className="fab-overview">
                <div className="fab-wrap fab-overview-grid">
                    <Reveal>
                        <p className="fab-kicker">OVERVIEW</p>
                    </Reveal>

                    <div>
                        <Reveal>
                            <h2>{data.overview.headline}</h2>
                        </Reveal>

                        <Reveal delay={0.1} className="fab-overview-copy">
                            <p>{data.overview.description}</p>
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
                    {data.capabilities.map((cap, i) => {
                        const no = String(i + 1).padStart(2, "0");

                        return (
                            <Reveal
                                className="capability-card"
                                delay={i * 0.07}
                                key={no}
                            >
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
                aria-label={`${data.title} solutions`}
            >
                {data.items.map((item, i) => {
                    const itemNo = String(i + 1).padStart(2, "0");

                    return (
                        <article
                            className={`product-row ${i % 2 ? "product-row-flip" : ""
                                }`}
                            key={item.title}
                        >
                            <Reveal className="product-copy">
                                <div className="product-meta">
                                    <span>
                                        {itemNo} / {totalItems}
                                    </span>
                                    <span>{data.title.toUpperCase()}</span>
                                </div>

                                <h2>{item.title}</h2>
                                <p>{item.description}</p>

                                {/* <a className="product-link" href="/#contact">
                                        {item.cta || "Learn more"}
                                        <span>
                                            <FiArrowRight />
                                        </span>
                                    </a> */}
                            </Reveal>

                            <Reveal className="product-image" delay={0.1}>
                                {item.image ? (
                                    <div className="relative aspect-5/3 w-full overflow-hidden">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover"
                                        />
                                    </div>
                                ) : (
                                    <ProjectVisual
                                        type={data.visual}
                                        label={item.title}
                                        code={data.tag}
                                    />
                                )}
                            </Reveal>
                        </article>
                    );
                })}
            </section>


            <RelatedSection
                data={visible}
                setPrevSlide={() =>
                    setSlide(
                        (slide - 1 + related.length) %
                        related.length
                    )}
                setNextSlide={() =>
                    setSlide((slide + 1) % related.length)
                }
            />


            <section className="fab-contact-band">
                <div className="fab-wrap fab-contact-inner">
                    <div>
                        <p className="fab-kicker">
                            HAVE A PROJECT REQUIREMENT?
                        </p>

                        <h2>
                            Let’s build
                            <br />
                            <span>what’s possible.</span>
                        </h2>

                        <p>
                            Talk to our team about your{" "}
                            {data.short.toLowerCase()} requirements.
                            We’ll help shape a practical solution for your
                            operation.
                        </p>
                    </div>

                    <a className="fab-button" href="/#contact">
                        START A PROJECT <FiArrowUpRight />
                    </a>
                </div>
            </section>
        </main>
    );
}






function RelatedSection({
    data,
    setPrevSlide,
    setNextSlide,
}: {
    data: SolutionInterface[];
    setPrevSlide: () => void;
    setNextSlide: () => void;
}) {
    return (
        <section className="related-section">
            <div className="fab-wrap">
                <div className="related-heading">
                    <Reveal>
                        <p className="fab-kicker">
                            EXPLORE OUR EXPERTISE
                        </p>
                        <h2>
                            More solutions<span>.</span>
                        </h2>
                    </Reveal>

                    <div className="related-controls">
                        <button
                            aria-label="Previous solutions"
                            onClick={setPrevSlide}
                        >
                            <FiChevronLeft />
                        </button>

                        <button
                            aria-label="Next solutions"
                            onClick={setNextSlide}
                        >
                            <FiChevronRight />
                        </button>
                    </div>
                </div>

                <div className="related-grid">
                    {data.map((item, i) => (
                        <Reveal
                            className="related-card"
                            delay={i * 0.07}
                            key={item.slug}
                        >
                            <a href={item.href}>
                                <div className="relative aspect-5/3 w-full overflow-hidden bg-slate-900">
                                    {item.video?.trim() ? (
                                        <video
                                            src={item.video}
                                            muted
                                            playsInline
                                            preload="metadata"
                                            className="absolute inset-0 h-full w-full object-cover"
                                        />
                                    ) : item.image?.trim() ? (
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-cover"
                                        />
                                    ) : (
                                        <ProjectVisual
                                            type={item.visual}
                                            label={item.title}
                                            code="RELATED SOLUTION"
                                        />
                                    )}
                                </div>

                                <div className="related-card-copy">
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                    {<span>
                                        EXPLORE <FiArrowUpRight />
                                    </span>}
                                </div>
                            </a>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

