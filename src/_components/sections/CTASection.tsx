"use client"
import { FiArrowUpRight } from 'react-icons/fi'
import Reveal from '../effects/Reveal'


export default function CTASection() {
    return (
        <section className="contact-cta section-pad" id="contact">
            <div className="section-kicker"><span>04</span><span>HAVE A PROJECT IN MIND?</span></div>
            <Reveal><h2>Let’s make<br /><span>something work.</span></h2></Reveal>
            <div className="contact-bottom">
                <p>
                    Tell us what you’re trying to solve. Our team is ready to help turn your next engineering
                    challenge into a practical solution.
                </p>
                <a
                    className="button button-primary"
                    href="/contact">
                    Start a conversation <FiArrowUpRight /></a>
            </div>
        </section>
    )
}
