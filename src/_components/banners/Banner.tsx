"use client"

import { useState } from "react"
import { FiArrowRight, FiArrowUpRight, FiChevronDown } from "react-icons/fi"
import Reveal from "../effects/Reveal"

export default function Banner() {
    const [videoFailed, setVideoFailed] = useState(false)

    const video = "/media/solutions/videos/site_commissioning.mp4"
    const image = "/media/solutions/images/03_site_commissioning.jpg"

    return (
        <section className="hero relative overflow-hidden" id="home">

            {/* Background media */}
            <div className="hero-backdrop absolute inset-0 overflow-hidden">

                {!videoFailed ? (
                    <video
                        className="absolute inset-0 h-full w-full object-cover"
                        src={video}
                        poster={image}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        onError={() => setVideoFailed(true)}
                    />
                ) : (
                    <img
                        className="absolute inset-0 h-full w-full object-cover"
                        src={image}
                        alt="CHARMTEQ engineering operations"
                    />
                )}

                {/* Dark overlay */}
                <div className="absolute inset-0 z-1 bg-black/50" />

                {/* Existing visual effects */}
                <div className="hero-lines relative z-2" />
                <div className="hero-glow relative z-2" />

                <div className="hero-blueprint relative z-[2]">
                    <span>ENGINEERING / 001</span>
                    <span>DESIGN · BUILD · SUPPORT</span>
                    <span>17°49' S / 31°03' E</span>
                </div>
            </div>

            {/* Hero content */}
            <div className="hero-inner relative z-10">
                <Reveal className="hero-copy">
                    <div className="eyebrow">
                        <span className="eyebrow-dot" />
                        ENGINEERING WITH PURPOSE
                        <span className="eyebrow-line" />
                    </div>

                    <h1>
                        We are
                        <br />
                        <em>CHARMTEQ.</em>
                    </h1>

                    <p className="hero-lead text-taupe-100">
                        Engineering, innovation and technology to solve
                        practical problems and contribute to Zimbabwe’s growth.
                    </p>

                    <div className="hero-actions">
                        <a className="button button-primary" href="#">
                            Explore our capabilities
                            <FiArrowUpRight />
                        </a>

                        <a className="text-link text-taupe-100" href="#">
                            Discover who we are
                            <FiArrowRight />
                        </a>
                    </div>
                </Reveal>

                <div className="hero-side-note">
                    <span>01 / 06</span>
                    <span>ENGINEERED IN ZIMBABWE</span>
                </div>
            </div>

            {/* Scroll cue */}
            <a className="scroll-cue relative z-10" href="#mission">
                <span>SCROLL TO EXPLORE</span>
                <FiChevronDown />
            </a>

            {/* Bottom line */}
            <div className="hero-bottomline relative z-10 text-gray-300">
                <span>BUILT ON INGENUITY.</span>
                <span>DRIVEN BY POSSIBILITY.</span>
                <span>© CHARMTEQ ENGINEERING</span>
            </div>

        </section>
    )
}