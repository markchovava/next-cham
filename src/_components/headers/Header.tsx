"use client";

import { NAVDATA } from "@/_data/NAVDATA";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";


export default function Header() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", update, { passive: true });
        update();
        return () => window.removeEventListener("scroll", update);
    }, []);

    return (
        <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
            <div className="nav-shell">
                <a href="/" className="brand" aria-label="CHARMTEQ Engineering home">
                    <Image src="/images/logo.jpg" alt="CHARMTEQ Engineering" width={162} height={76} priority />
                </a>
                <nav className="desktop-nav" aria-label="Main navigation">
                    {NAVDATA.map(([label, href]) => (
                        <a key={label} href={href} className={label === "Contact" ? "active" : ""}>{label}</a>
                    ))}
                </nav>
                <a className="nav-cta" href="/#contact">Start a project <FiArrowUpRight /></a>
                <button
                    className="menu-toggle"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                >
                    {open ? <FiX /> : <FiMenu />}
                </button>
            </div>
            <motion.nav
                className="mobile-menu"
                initial={false}
                animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                transition={{ duration: 0.25 }}
                aria-label="Mobile navigation"
            >
                {NAVDATA.map(([label, href]) => (
                    <a key={label} href={href} onClick={() => setOpen(false)}>{label}<FiArrowUpRight /></a>
                ))}
                <a href="/#contact" onClick={() => setOpen(false)}>Start a project <FiArrowUpRight /></a>
            </motion.nav>
        </header>
    );
}