"use client";

import { NewsInterface } from "@/_entity/NewsEntity";
import Link from "next/link";
import Reveal from "../effects/Reveal";




// Uses the same DesignVisual blueprint markup and class system as page.tsx.
function NewsImagePlaceholder({ data }: { data: NewsInterface }) {
    return (
        <div
            className="fabrication-visual design-visual design-hero news-detail-feature-visual"
            role="img"
            aria-label={data.visualLabel}
        >
            <div className="design-blueprint">
                <span className="blueprint-line line-one" />
                <span className="blueprint-line line-two" />
                <span className="blueprint-ring ring-one" />
                <span className="blueprint-ring ring-two" />
                <span className="blueprint-axis axis-one" />
                <span className="blueprint-axis axis-two" />
                <span className="blueprint-block block-one" />
                <span className="blueprint-block block-two" />
            </div>
            <div className="visual-caption">
                <span>CHARMTEQ / {data.visualCode}</span>
                <strong>{data.visualLabel}</strong>
                <small>IMAGE PLACEHOLDER · REPLACE WITH data FEATURE IMAGE</small>
            </div>
            <span className="visual-corner">{data.category}</span>
        </div>
    );
}

export default function NewsViewSection({ data }: { data: NewsInterface }) {

    return (
        <>
            <main className="news-detail-page">
                <div className="news-detail-wrap fab-wrap">
                    <div className="news-detail-breadcrumb">
                        <Link href="/">HOME</Link>
                        <span>/</span>
                        <Link href="/news">NEWS</Link>
                        <span>/</span>
                        <span>DETAIL</span>
                    </div>

                    <Reveal className="news-detail-heading">
                        <h1>{data.title}</h1>
                        <div className="news-detail-meta">
                            <span>
                                CATEGORY: <strong>{data.category}</strong>
                            </span>
                            <span>
                                DATE: <strong>{data.date.toUpperCase()}</strong>
                            </span>
                            <span>{data.readTime}</span>
                        </div>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <NewsImagePlaceholder data={data} />
                    </Reveal>

                    <div className="news-detail-content">
                        <Reveal>
                            <p className="text-2xl mb-3">{data.desc}</p>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <div className="text-sm font-light leading-relaxed text-gray-300 space-y-4">
                                {data.content}
                            </div>
                        </Reveal>
                    </div>
                </div>
            </main>
        </>
    )
}
