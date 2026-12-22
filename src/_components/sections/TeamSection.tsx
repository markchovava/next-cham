
"use client";

import { FiArrowUpRight } from "react-icons/fi";
import { motion, useReducedMotion } from "motion/react";
import { TEAMDATA } from "@/_data/TEAMDATA";
import Image from "next/image";

type PortraitProps = {
    src?: string;
    initials: string;
    tone?: string;
    name: string;
    sizes?: string;
    priority?: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

// Animation variants
const fadeUp = {
    hidden: {
        opacity: 0,
        y: 35,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease,
        },
    },
};

const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const cardAnimation = {
    hidden: {
        opacity: 0,
        y: 45,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease,
        },
    },
};

// Portrait component
function Portrait({
    src,
    initials,
    tone = "warm",
    name,
    sizes = "(max-width: 800px) 100vw, 33vw",
    priority = false,
}: PortraitProps) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div
            className={`portrait-placeholder ${tone} relative w-full aspect-4/5 overflow-hidden`}
        >
            {src ? (
                <>
                    <motion.div
                        className="absolute inset-0"
                        whileHover={
                            shouldReduceMotion
                                ? undefined
                                : { scale: 1.06 }
                        }
                        transition={{
                            duration: 0.8,
                            ease,
                        }}
                    >
                        <Image
                            src={src}
                            alt={`${name} portrait`}
                            fill
                            sizes={sizes}
                            className="object-cover object-top"
                            priority={priority}
                        />
                    </motion.div>

                    {/* Image overlay */}
                    <motion.div
                        className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent pointer-events-none"
                        initial={{ opacity: 0.7 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                    />
                </>
            ) : (
                <>
                    <div className="portrait-ring" />
                    <span>{initials}</span>
                    <small>PORTRAIT IMAGE</small>
                </>
            )}
        </div>
    );
}

export default function TeamSection() {
    const shouldReduceMotion = useReducedMotion();

    const ceo = TEAMDATA[0];
    const directors = TEAMDATA.slice(1);

    return (
        <section className="leadership-section fab-wrap">

            {/* Executive Leadership */}
            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                <p className="about-kicker">
                    LEADERSHIP
                </p>

                <h2>
                    Executive Leadership<span>.</span>
                </h2>
            </motion.div>

            {/* CEO Profile */}
            {ceo && (
                <motion.div
                    className="ceo-card"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: 0.15 }}
                >
                    <motion.div
                        className="ceo-portrait overflow-hidden"
                        whileHover={
                            shouldReduceMotion
                                ? undefined
                                : { y: -5 }
                        }
                        transition={{ duration: 0.4, ease }}
                    >
                        <Portrait
                            src={ceo.image}
                            initials={ceo.initials}
                            tone="warm"
                            name={ceo.name}
                            sizes="(max-width: 800px) 100vw, 40vw"
                            priority
                        />
                    </motion.div>

                    <motion.div
                        className="ceo-copy"
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <motion.p
                            className="about-kicker"
                            variants={fadeUp}
                        >
                            {ceo.title}
                        </motion.p>

                        <motion.h3 variants={fadeUp}>
                            {ceo.name}
                        </motion.h3>

                        <motion.p
                            className="ceo-role"
                            variants={fadeUp}
                        >
                            {ceo.role}
                        </motion.p>

                        <motion.div
                            className="ceo-bio"
                            variants={fadeUp}
                        >
                            {ceo.bio}
                        </motion.div>

                        <motion.a
                            href="/who-we-are/founder"
                            className="profile-link group"
                            variants={fadeUp}
                            whileHover={
                                shouldReduceMotion
                                    ? undefined
                                    : { x: 5 }
                            }
                            whileTap={{ scale: 0.97 }}
                            transition={{ duration: 0.25 }}
                        >
                            VIEW PROFILE &amp; ENQUIRE

                            <motion.span
                                className="inline-flex"
                                whileHover={
                                    shouldReduceMotion
                                        ? undefined
                                        : { x: 4, y: -4 }
                                }
                                transition={{ duration: 0.25 }}
                            >
                                <FiArrowUpRight />
                            </motion.span>
                        </motion.a>
                    </motion.div>
                </motion.div>
            )}

            {/* Board & Executive Team */}
            <motion.div
                className="board-heading"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                <p className="about-kicker">
                    GOVERNANCE &amp; STRATEGY
                </p>

                <h3>Board &amp; Executive Team</h3>
            </motion.div>

            {/* Directors Grid */}
            <motion.div
                className="directors-grid"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                {directors.map((person) => (
                    <motion.div
                        className="director-card group"
                        key={person.id}
                        variants={cardAnimation}
                        whileHover={
                            shouldReduceMotion
                                ? undefined
                                : {
                                    y: -8,
                                    transition: {
                                        duration: 0.3,
                                        ease,
                                    },
                                }
                        }
                    >
                        {/* Portrait */}
                        <div className="overflow-hidden">
                            <Portrait
                                src={person.image}
                                initials={person.initials}
                                tone="warm"
                                name={person.name}
                            />
                        </div>

                        {/* Information */}
                        <div className="director-info">
                            <motion.h4
                                className="transition-colors duration-300"
                            >
                                {person.name}
                            </motion.h4>

                            <p>{person.role}</p>
                        </div>

                        {/* Hover indicator */}
                        <motion.div
                            className="h-0.5 bg-current origin-left"
                            initial={{ scaleX: 0 }}
                            whileHover={{ scaleX: 1 }}
                            transition={{ duration: 0.35 }}
                        />
                    </motion.div>
                ))}
            </motion.div>

        </section>
    );
}
