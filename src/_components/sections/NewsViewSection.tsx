"use client";

import { NewsInterface } from "@/_entity/NewsEntity";
import Link from "next/link";
import Image from "next/image";
import Reveal from "../effects/Reveal";
import CTASection from "./CTASection";




function NewsFeatureImage({ data }: { data: NewsInterface }) {
    return (
        <div className="relative w-full aspect-5/2 overflow-hidden">
            <Image
                src={data.image}
                alt={data.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
            />
        </div>
    );
}

export default function NewsViewSection({
    data,
}: {
    data: NewsInterface;
}) {
    return (
        <>
            <main className="news-detail-page">
                <div className="news-detail-wrap fab-wrap">

                    {/* Breadcrumb */}
                    <div className="news-detail-breadcrumb">
                        <Link href="/">HOME</Link>
                        <span>/</span>
                        <Link href="/news">NEWS</Link>
                        <span>/</span>
                        <span>DETAIL</span>
                    </div>

                    {/* Article Heading */}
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

                    {/* Featured Article Image */}
                    <Reveal delay={0.1}>
                        <NewsFeatureImage data={data} />
                    </Reveal>

                    {/* Article Content */}
                    <div className="news-detail-content">

                        <Reveal>
                            <p className="text-2xl my-3">
                                {data.desc}
                            </p>
                        </Reveal>

                        <Reveal delay={0.08}>
                            <div className="text-sm font-light leading-relaxed text-gray-300 space-y-4">
                                {data.content}
                            </div>
                        </Reveal>

                    </div>
                </div>

                {/* CTASection */}
                <CTASection />
            </main>
        </>
    );
}