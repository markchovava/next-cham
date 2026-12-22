
"use client";

import Reveal from "../effects/Reveal";
import { FiArrowUpRight } from "react-icons/fi";
import { SOLUTIONSDATA } from "@/_data/SOLUTIONSDATA";
import Link from "next/link";
import Image from "next/image";

const services = SOLUTIONSDATA;

export default function SolutionsSection() {
    return (
        <section className="solutions" id="solutions">

            <div className="solutions-heading section-pad">
                <div>
                    <div className="section-kicker">
                        <span>02</span>
                        <span>WHAT WE DO</span>
                    </div>

                    <h2>
                        Built to solve.<br />
                        <span>Made to matter.</span>
                    </h2>
                </div>

                <p>
                    From the first sketch to the final installation,
                    we bring engineering ideas to life with precision,
                    creativity and care.
                </p>
            </div>

            {services.map((service, index) => (
                <article
                    className={`service-row ${index % 2 ? "service-row-reverse" : ""
                        }`}
                    id={["fabrication", "heavy", "agri", "design", "smart", "site"][index]}
                    key={service.no}
                >
                    <Reveal className="service-copy">

                        <div className="service-meta">
                            <span>{service.no} / 06</span>
                            <span>{service.tag}</span>
                        </div>

                        <h3>{service.title}</h3>

                        <p>{service.desc}</p>

                        <Link className="service-link uppercase" href={service.href}>
                            View More
                            <span>
                                <FiArrowUpRight />
                            </span>
                        </Link>

                    </Reveal>

                    {/* Service Video / Image */}
                    <Reveal className="service-visual" delay={0.1}>
                        <div className="relative w-full aspect-4/3 overflow-hidden">

                            {service.video ? (
                                <video
                                    key={service.video}
                                    src={service.video}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                                />
                            ) : service.image ? (
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                                />
                            ) : null}

                        </div>
                    </Reveal>

                </article>
            ))}

        </section>
    );
}
