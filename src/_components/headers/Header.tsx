
"use client";

import { NAVDATA } from "@/_data/NAVDATA";
import { Suspense, useEffect, useState } from "react";
import { motion } from "motion/react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import Logo from "../logos/Logo";
import Link from "next/link";
import { useNavStore } from "@/_store/useNavStore";

function NavigationLinks() {
    const { current, setCurrent } = useNavStore()


    return (
        <>
            {NAVDATA.map(([label, href]) => (
                <Link
                    key={href}
                    href={href}
                    className={`${current[1] === href ? "active" : ""} flex`}
                    onClick={() => {
                        setCurrent([label, href]);

                    }}
                >
                    {label}
                    {/* <FiArrowUpRight /> */}
                </Link>
            ))}
        </>
    );
}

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
                <Logo />

                <nav className="desktop-nav text-xs" aria-label="Main navigation">
                    <Suspense fallback={null}>
                        <NavigationLinks />
                    </Suspense>
                </nav>

                <Link className="nav-cta" href="/#contact">
                    Start a project <FiArrowUpRight />
                </Link>

                <button
                    type="button"
                    className="menu-toggle"
                    onClick={() => setOpen((prev) => !prev)}
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                >
                    {open ? <FiX /> : <FiMenu />}
                </button>
            </div>

            <motion.nav
                className="mobile-menu overflow-hidden"
                initial={false}
                animate={{
                    height: open ? "auto" : 0,
                    opacity: open ? 1 : 0,
                }}
                transition={{ duration: 0.25 }}
                aria-label="Mobile navigation"
            >
                <Suspense fallback={null}>
                    <NavigationLinks />
                </Suspense>

                <Link href="/contact" onClick={() => setOpen(false)}>
                    Start a project <FiArrowUpRight />
                </Link>
            </motion.nav>
        </header>
    );
}
