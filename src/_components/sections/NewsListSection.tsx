"use client"

import { FiArrowUpRight } from "react-icons/fi";
import Reveal from "../effects/Reveal";
import { NewsInterface } from "@/_entity/NewsEntity";
import Image from "next/image";
import CTASection from "./CTASection";



function ProjectVisual({
    image,
    label,
}: {
    image: string;
    label: string;
}) {
    return (
        <div className="news-image">
            <Image
                src={image}
                alt={label}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="news-card-image"
            />

            <span className="news-image-arrow" aria-hidden="true">
                <FiArrowUpRight />
            </span>
        </div>
    );
}



export default function NewsListSection({ data }: { data: NewsInterface[] }) {
    return (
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
                        {data.map((article, index) => (
                            <Reveal
                                className="news-card"
                                delay={index * 0.055}
                                key={article.slug}
                            >
                                <a href={`/news/${article.slug}`} className="news-card-link">
                                    {/* Change it to image */}
                                    <ProjectVisual
                                        image={article.image}
                                        label={article.title}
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

            {/* CTASection */}
            <CTASection />
        </main>
    )
}
