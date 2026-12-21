"use client";


import { useRef } from "react";
import {
  FiArrowUpRight, FiChevronLeft, FiChevronRight,
} from "react-icons/fi";
import Header from "@/_components/headers/Header";
import Reveal from "@/_components/effects/Reveal";



const capabilities = [
  { title: "Machinery Installation", description: "On-site machinery installation, levelling, and commissioning." },
  { title: "Electrical Calibration", description: "Full electrical hookups, motor drive calibration, and test runs." },
  { title: "Preventative Maintenance", description: "Preventative maintenance schedules and rapid replacement parts." },
  { title: "Operator Training", description: "Operator training and documented operational procedures." },
];

const services = [
  {
    title: "Equipment Rigging",
    description: "On-site equipment rigging, assembly, and shaft & pulley laser alignment.",
    image: "/images/site-support.jpg",
    alt: "Engineers carrying out equipment rigging and alignment",
    href: "/solutions/site-commissioning-and-support/equipment-rigging",
  },
  {
    title: "Electrical Testing",
    description: "Electrical testing, drive calibration, and operator safety training.",
    image: "/images/electrical-testing.jpg",
    alt: "Industrial electrical testing and motor equipment",
    href: "/solutions/site-commissioning-and-support/electrical-testing",
  },
  {
    title: "Emergency Repairs",
    description: "Emergency breakdown repairs and plant modification & retrofitting.",
    image: "/images/emergency-repairs.jpg",
    alt: "Industrial machinery undergoing emergency field repairs",
    href: "/solutions/site-commissioning-and-support/emergency-repairs",
  },
  {
    title: "Preventive Maintenance",
    description: "Scheduled preventive maintenance and replacement parts fabrication.",
    image: "/images/preventive-maintenance.jpg",
    alt: "Industrial components prepared for preventive maintenance",
    href: "/solutions/site-commissioning-and-support/preventive-maintenance",
  },
];

const otherSolutions = [
  { title: "Steel & Industrial Fabrication", image: "/images/steel-fabrication.png", href: "/solutions/steel-and-industrial-fabrication" },
  { title: "Heavy Engineering", image: "/images/heavy-engineering.webp", href: "/solutions/heavy-engineering" },
  { title: "Agricultural Engineering", image: "/images/agricultural-engineering.jpg", href: "/solutions/agricultural-engineering" },
  { title: "Product Design & Rapid R&D", image: "/images/cad-drawings.jpg", href: "/solutions/product-design-and-rapid-rd" },
  { title: "Smart Technology & Podiums", image: "/images/smart-podiums.jpg", href: "/solutions/smart-technology-and-podiums" },
];



function SmartVisual({ type, label, code }: { type: string; label: string; code: string }) {
  return (
    <div className={`fabrication-visual smart-visual smart-${type}`} role="img" aria-label={`${label} image placeholder`}>
      <div className="smart-scene">
        <div className="smart-panel">
          <span className="smart-screen"><i /><i /><i /><b>CHARMTEQ</b><small>ENGINEERING SYSTEMS</small></span>
          <span className="smart-side" />
          <span className="smart-base" />
        </div>
        <span className="smart-light light-a" />
        <span className="smart-light light-b" />
      </div>
      <div className="visual-caption">
        <span>CHARMTEQ / SITE SERVICES</span>
        <strong>{label}</strong>
        <small>IMAGE PLACEHOLDER · {code}</small>
      </div>
      <span className="visual-corner">SS—{type.slice(0, 2).toUpperCase()}</span>
    </div>
  );
}



export default function Page() {
  const carouselRef = useRef<HTMLUListElement>(null);

  const scrollCarousel = (direction: "prev" | "next") => {
    if (!carouselRef.current) return;
    const amount = carouselRef.current.clientWidth * 0.78;
    carouselRef.current.scrollBy({ left: direction === "next" ? amount : -amount, behavior: "smooth" });
  };

  return (
    <>
      <Header />
      <main className="site-support-page">
        <section className="support-hero fab-wrap">
          <div className="support-breadcrumb">
            <a href="/">HOME</a><span>/</span><span>SITE COMMISSIONING & SUPPORT</span>
          </div>
          <Reveal>
            <p className="support-eyebrow"><span /> ENGINEERING / SITE SERVICES</p>
            <h1>Site Commissioning <span>&</span><br />Support<span>.</span></h1>
          </Reveal>
          <Reveal delay={0.12} className="support-hero-image">
            <SmartVisual
              type="hero"
              label="On-site commissioning & engineering support"
              code="RIGGING · ALIGNMENT · INSTALLATION"
            />
          </Reveal>
        </section>

        <section className="support-overview">
          <div className="fab-wrap support-overview-grid">
            <Reveal><p className="support-kicker">OVERVIEW</p></Reveal>
            <div>
              <Reveal>
                <h2>On-site rigging, mechanical alignment, electrical integration, and preventative maintenance schedules for long-term reliability.</h2>
              </Reveal>
              <Reveal delay={0.1} className="support-overview-copy">
                <p>Our commitment does not end when machinery rolls off the truck. We provide full on-site rigging, mechanical alignment, electrical integration, operator training, and lifetime maintenance support.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="support-capabilities fab-wrap">
          <Reveal className="support-section-heading">
            <p className="support-kicker">CAPABILITIES</p>
            <h2>What this covers<span>.</span></h2>
          </Reveal>
          <div className="support-features">
            {capabilities.map((item, index) => (
              <Reveal className="support-feature" delay={index * 0.06} key={item.title}>
                <span className="support-feature-index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="support-services" aria-label="Site commissioning services">
          {services.map((service, index) => (
            <article className={`support-service ${index % 2 === 1 ? "is-flipped" : ""}`} key={service.title}>
              <div className="fab-wrap support-service-grid">
                <Reveal className="support-service-copy">
                  <p className="support-kicker">0{index + 1} / SITE SUPPORT</p>
                  <h2>{service.title}<span>.</span></h2>
                  <p className="support-service-description">{service.description}</p>
                  <a className="support-link" href={service.href}>
                    <span>Learn more <span className="sr-only">about {service.title}</span></span>
                    <span className="support-link-arrow"><FiArrowUpRight /></span>
                  </a>
                </Reveal>
                <Reveal className="support-service-image" delay={0.1}>
                  <SmartVisual
                    type={["podium", "touch", "audio", "motor"][index]}
                    label={service.title}
                    code={["RIGGING · ALIGNMENT", "ELECTRICAL · CALIBRATION", "BREAKDOWN · REPAIR", "SCHEDULED · RELIABILITY"][index]}
                  />
                </Reveal>
              </div>
            </article>
          ))}
        </section>

        <section className="support-more">
          <div className="fab-wrap">
            <div className="support-more-heading">
              <Reveal><h2>More solutions<span>.</span></h2></Reveal>
              <div className="support-carousel-controls">
                <button type="button" aria-label="Previous solutions" onClick={() => scrollCarousel("prev")}><FiChevronLeft /></button>
                <button type="button" aria-label="Next solutions" onClick={() => scrollCarousel("next")}><FiChevronRight /></button>
              </div>
            </div>
            <ul className="support-carousel" ref={carouselRef}>
              {otherSolutions.map((solution) => (
                <li className="support-solution-card" key={solution.title}>
                  <a href={solution.href}>
                    <div className="support-solution-image">
                      <SmartVisual
                        type="podium"
                        label={solution.title}
                        code="RELATED ENGINEERING SOLUTION"
                      />
                    </div>
                    <h3>{solution.title}</h3>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

    </>
  );
}
