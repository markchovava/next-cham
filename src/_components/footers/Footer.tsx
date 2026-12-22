"use client"

import { APPDATA } from '@/_data/APPDATA'
import { FOOTERNAVDATA } from '@/_data/NAVDATA'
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
                <div className="footer-column">
                    <h4>EXPLORE</h4>
                    {FOOTERNAVDATA.map(([name, href], key) => (
                        <Link
                            key={key}
                            href={href}>
                            {name}
                        </Link>
                    ))}
                </div>
                <div className="footer-column contact-column">
                    <h4>GET IN TOUCH</h4>
                    <p className='flex gap-1'>
                        <FiMapPin /> {APPDATA.address}</p>
                    <p className='flex gap-1'>
                        <FiPhone /> {APPDATA.phone}
                    </p>
                    <p className='flex gap-1'>
                        <Link href={`mailto:${APPDATA.email}`} className='flex gap-3'>
                            <FiMail /> {APPDATA.email}
                        </Link>

                    </p>
                </div>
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
