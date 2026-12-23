import Reveal from '@/_components/effects/Reveal'
import Header from '@/_components/headers/Header'
import CTASection from '@/_components/sections/CTASection'
import { SOLUTIONSDATA } from '@/_data/SOLUTIONSDATA';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';



const services = SOLUTIONSDATA;

export default function page() {
    return (
        <>
            <Header />
            <section className="fab-hero fab-wrap">
                <div className="fab-breadcrumb">
                    <a href="/">HOME</a>
                    <span>/</span>
                    <a href="/solutions">SOLUTIONS</a>
                </div>

                <Reveal>
                    <p className="fab-eyebrow">
                        <i />
                        What we do
                    </p>

                    <h1>
                        Our Solutions
                        <span>.</span>
                    </h1>
                </Reveal>
            </section>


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

            <CTASection />
        </>
    )
}
