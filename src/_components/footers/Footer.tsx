"use client"

import { SERVICESDATA } from '@/_data/SERVICESDATA'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'


export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="footer-brand">
                    <Image
                        src="/images/logo.jpg"
                        alt="CHARMTEQ Engineering"
                        width={188} height={88} />
                    <p>
                        Engineering, innovation and technology for a stronger industrial future.
                    </p>
                </div>
                <div className="footer-column">
                    <h4>CAPABILITIES</h4>
                    {SERVICESDATA.map((i, key) =>
                        <a key={key} href={i.href}>{i.title}</a>)}</div>
                <div className="footer-column"><h4>EXPLORE</h4><a href="#mission">Who we are</a><a href="#solutions">Our solutions</a><a href="#contact">Contact & RFQ</a></div>
                <div className="footer-column contact-column">
                    <h4>GET IN TOUCH</h4>
                    <p>
                        <FiMapPin /> 2 Park Road, Suburbs,<br />Bulawayo, Zimbabwe</p>
                    <a href="tel:+263782210021"><FiPhone /> +263 782210021</a>
                    <a href="tel:+263714004720"><FiPhone /> +263 714 004 720</a>
                    <a href="mailto:info@fldesigners.co.zw"><FiMail /> info@fldesigners.co.zw</a></div>
            </div>
            <div className="footer-legal">
                <span>© 2026 CHARMTEQ Engineering. All rights reserved.</span>
                <span>CREATIVITY IN WHAT WE SPEAK.</span>
                <Link href="https://fldesigners.co.zw"
                    target="_blank" rel="noreferrer">MADE BY FL DESIGNERS
                    <FiArrowUpRight />
                </Link>
            </div>
        </footer>
    )
}
