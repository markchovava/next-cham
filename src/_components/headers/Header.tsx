"use client";

import { NAVDATA } from "@/_data/NAVDATA";
import { Suspense, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import Logo from "../logos/Logo";
import Link from "next/link";
import { useNavStore } from "@/_store/useNavStore";

function NavigationLinks({
    onNavigate,
    mobile = false,
}: {
    onNavigate?: () => void;
    mobile?: boolean;
}) {
    const { current, setCurrent } = useNavStore();

    return (
        <>
            {NAVDATA.map(([label, href]) => {
                const active = current[1] === href;

                return (
                    <Link
                        key={href}
                        href={href}
                        onClick={() => {
                            setCurrent([label, href]);
                            onNavigate?.();
                        }}
                        className={
                            mobile
                                ? `
                                    flex w-full shrink-0 items-center
                                    rounded-md px-4 py-4.25
                                    text-[15px] font-medium
                                    transition-colors duration-200
                                    hover:bg-white/10
                                    active:bg-white/15
                                    ${active
                                    ? "bg-white/8 text-[#a6ce39]"
                                    : "text-[#d1d7ce]"
                                }
                                `
                                : `
                                    flex items-center whitespace-nowrap
                                    text-[11px] font-medium
                                    transition-colors duration-200
                                    hover:text-[#a6ce39]
                                    ${active
                                    ? "text-[#a6ce39]"
                                    : "text-[#d1d7ce]"
                                }
                                `
                        }
                    >
                        {label}
                    </Link>
                );
            })}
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

    // Close menu when switching to desktop.
    useEffect(() => {
        const media = window.matchMedia("(min-width: 901px)");

        const handleResize = () => setOpen(false);

        media.addEventListener("change", handleResize);

        return () => media.removeEventListener("change", handleResize);
    }, []);

    // Prevent background scrolling while mobile menu is open.
    useEffect(() => {
        if (!open) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [open]);

    return (
        <header
            className={`
                fixed inset-x-0 top-0 z-100
                border-b transition-all duration-300
                ${scrolled
                    ? "h-18 border-white/10 bg-[#080b09]/95 backdrop-blur-xl"
                    : "h-22 border-transparent bg-[#080b09]/55"
                }
                max-[900px]:h-19
                ${scrolled ? "max-[900px]:h-17" : ""}
            `}
        >
            {/* HEADER BAR */}
            <div
                className="
                    mx-auto flex h-full max-w-375
                    items-center justify-between
                    gap-5
                    px-[clamp(18px,5.4vw,82px)]
                "
            >
                {/* LOGO */}
                <div className="flex shrink-0 items-center rounded-xs bg-white px-2.25 py-1">
                    <div className="w-33 max-[1150px]:w-28.75">
                        <Logo />
                    </div>
                </div>

                {/* DESKTOP NAVIGATION */}
                <nav
                    className="
                        ml-auto mr-auto hidden
                        items-center
                        gap-[clamp(10px,1.45vw,23px)]
                        min-[901px]:flex
                        max-[1150px]:gap-3
                        max-[1050px]:gap-2.5
                    "
                    aria-label="Main navigation"
                >
                    <Suspense fallback={null}>
                        <NavigationLinks />
                    </Suspense>
                </nav>

                {/* DESKTOP CTA */}
                <Link
                    href="/contact"
                    className="
                        hidden shrink-0
                        items-center gap-3
                        bg-[#a6ce39]
                        px-4 py-3.25
                        text-[10px] font-extrabold
                        uppercase tracking-[0.08em]
                        text-black
                        transition-colors hover:bg-[#b8dc4e]
                        min-[901px]:flex
                        max-[1150px]:px-3
                    "
                >
                    <span className="text-black">Start a project</span>
                    <FiArrowUpRight size={16} className="text-black" />
                </Link>

                {/* MOBILE MENU BUTTON */}
                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    className="
                        ml-auto flex items-center justify-center
                        rounded-md p-2
                        text-white
                        transition-colors
                        hover:bg-white/10
                        active:bg-white/20
                        min-[901px]:hidden
                    "
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    aria-controls="mobile-navigation"
                >
                    {open ? <FiX className="text-3xl" /> : <FiMenu className="text-3xl" />}
                </button>
            </div>

            {/* MOBILE NAVIGATION */}
            <AnimatePresence initial={false}>
                {open && (
                    <motion.nav
                        id="mobile-navigation"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                            duration: 0.3,
                            ease: "easeInOut",
                        }}
                        className="
                            absolute inset-x-0 top-full
                            flex flex-col
                            overflow-hidden
                            border-t border-white/10
                            bg-[#0b100d]
                            min-[901px]:hidden
                        "
                        aria-label="Mobile navigation"
                    >
                        {/* SCROLLABLE MENU CONTENT */}
                        <div
                            className="
                                flex w-full
                                max-h-[calc(100dvh-68px)]
                                flex-col gap-1
                                overflow-x-hidden
                                overflow-y-auto
                                overscroll-contain
                                px-4 py-4
                                sm:px-6
                                touch-pan-y
                            "
                            style={{
                                WebkitOverflowScrolling: "touch",
                            }}
                        >
                            <Suspense fallback={null}>
                                <NavigationLinks
                                    mobile
                                    onNavigate={() => setOpen(false)}
                                />
                            </Suspense>

                            {/* MOBILE CONTACT LINK */}
                            <Link
                                href="/contact"
                                onClick={() => setOpen(false)}
                                className="
                                    mt-3 flex w-full shrink-0
                                    items-center justify-center gap-2
                                    rounded-md
                                    border border-[#a6ce39]/30
                                    bg-[#a6ce39]
                                    px-4 py-4.25
                                    text-[14px] font-bold
                                    text-black
                                    transition-colors
                                    hover:bg-[#b8dc4e]
                                    active:bg-[#91b82c]
                                "
                            >
                                <span className="text-black">Start a project</span>
                                <FiArrowUpRight size={19} className="text-black" />
                            </Link>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}
