"use client"
import Reveal from '../effects/Reveal'
import { FiArrowUpRight } from 'react-icons/fi'
import { SOLUTIONSDATA } from '@/_data/SOLUTIONSDATA'
import Link from 'next/link'
import ImagePlaceholder from '../cards/ImagePlaceholder'


const services = SOLUTIONSDATA

export default function SolutionsSection() {
    return (
        <>
            <section className="solutions" id="solutions">
                <div className="solutions-heading section-pad"><div><div className="section-kicker"><span>02</span><span>WHAT WE DO</span></div><h2>Built to solve.<br /><span>Made to matter.</span></h2></div><p>From the first sketch to the final installation, we bring engineering ideas to life with precision, creativity and care.</p></div>
                {services.map((service, index) => (
                    <article
                        className={`service-row ${index % 2 ? "service-row-reverse" : ""}`}
                        id={["fabrication", "heavy", "agri", "design", "smart", "site"][index]}
                        key={service.no}>
                        <Reveal className="service-copy">
                            <div className="service-meta">
                                <span>{service.no} / 06</span>
                                <span>{service.tag}</span>
                            </div>
                            <h3>{service.title}</h3><p>{service.desc}</p>
                            <Link className="service-link" href="#contact">
                                Discuss a project
                                <span><FiArrowUpRight /></span>
                            </Link>
                        </Reveal>
                        <Reveal className="service-visual" delay={.1}>
                            <ImagePlaceholder
                                label={service.short}
                                variant={service.visual} />
                        </Reveal>
                    </article>
                ))}
            </section>
        </>
    )
}
