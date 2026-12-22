
"use client";

import Image from "next/image";
import Header from "@/_components/headers/Header";
import Reveal from "@/_components/effects/Reveal";

const journey = [
    {
        period: "Before school",
        title: "The first question",
        description:
            "Curiosity started early. An interest in understanding how things worked became the foundation for a lifelong passion for creating, experimenting and solving practical problems.",
    },
    {
        period: "School years",
        title: "Building, not just studying",
        description:
            "Learning extended beyond the classroom. Exploring ideas, experimenting with different concepts and developing practical solutions became an important part of the journey.",
    },
    {
        period: "Japan",
        title: "International exposure",
        description:
            "International exposure broadened his perspective on technology, engineering and innovation, bringing new ideas and approaches to practical problem-solving.",
    },
    {
        period: "2020",
        title: "Cham Engineering & Projects (Pty) Ltd",
        description:
            "The entrepreneurial journey took shape with the establishment of Cham Engineering & Projects (Pty) Ltd in South Africa, marking an important step towards building an engineering enterprise.",
    },
    {
        period: "National award",
        title: "Recognition at home",
        description:
            "Recognition at home became another important milestone, reinforcing the value of locally developed ideas, innovation and practical engineering.",
    },
    {
        period: "2025 – 2026",
        title: "CHARMTEQ ENGINEERING (Private) Limited",
        description:
            "The vision evolved into CHARMTEQ Engineering, bringing together industrial fabrication, heavy machinery manufacturing, agricultural innovation and smart engineering systems.",
    },
];

const inventions = [
    {
        title: "Smart Podiums",
        description:
            "Exploring practical podium designs that combine presentation functionality, technology and thoughtful engineering.",
    },
    {
        title: "Hydroelectric Power Generation System",
        description:
            "An engineering concept exploring the conversion of flowing water into useful electrical energy.",
    },
    {
        title: "Two-Passenger Helicopter Prototype",
        description:
            "An aviation prototype exploring compact aircraft design, mechanical systems and personal transportation.",
    },
    {
        title: "Automatic Peanut Butter Making Machine",
        description:
            "A food-processing concept focused on automating the production of peanut butter through mechanical engineering.",
    },
    {
        title: "Automated Cooking Robot",
        description:
            "An automation concept exploring how robotics can assist with everyday cooking processes.",
    },
    {
        title: "Automated Bathing Robot",
        description:
            "An assistive robotics concept focused on developing practical solutions for personal-care activities.",
    },
    {
        title: "Grinding Mill",
        description:
            "A mechanical engineering project focused on material processing and practical grinding applications.",
    },
    {
        title: "Speaking Idol",
        description:
            "An interactive concept combining physical design, communication and voice-based functionality.",
    },
    {
        title: "Musical Instruments",
        description:
            "Exploring the design and construction of instruments through creativity, mechanics and experimentation.",
    },
    {
        title: "Mini Soccer Table",
        description:
            "A compact recreational engineering project inspired by the mechanics and excitement of football.",
    },
];

export default function FounderPage() {
    return (
        <>
            <Header />

            <main className="overflow-hidden bg-[#11140f] text-[#edf0e9] selection:bg-[#7dd25f] selection:text-[#11140f]">

                {/* FOUNDER HERO */}
                <section className="border-b border-white/8 bg-[#0a0c0c]">
                    <div className="mx-auto grid min-h-[85svh] max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-24">

                        <div>
                            <Reveal>
                                <nav className="mb-16 flex items-center gap-3 text-[10px] font-medium tracking-[0.2em] text-white/35">
                                    <a href="/" className="transition-colors hover:text-[#9eba8e]">
                                        HOME
                                    </a>
                                    <span>/</span>
                                    <a href="/who-we-are" className="transition-colors hover:text-[#9eba8e]">
                                        WHO WE ARE
                                    </a>
                                    <span>/</span>
                                    <span className="text-[#9eba8e]">THE FOUNDER</span>
                                </nav>
                            </Reveal>

                            <Reveal delay={0.08}>
                                <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.25em] text-[#9eba8e]">
                                    <span className="h-px w-7 bg-[#7dd25f]" />
                                    PEOPLE & ENGINEERING
                                </p>

                                <h1 className="max-w-2xl text-5xl font-bold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                                    Chamunorwa
                                    <span className="block">Madakadze</span>
                                </h1>

                                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9eba8e]">
                                    Engineer <span className="mx-2 text-white/30">·</span>
                                    Founder <span className="mx-2 text-white/30">·</span>
                                    Entrepreneur <span className="mx-2 text-white/30">·</span>
                                    Visionary
                                </p>

                                <p className="mt-7 max-w-xl text-sm leading-7 text-white/55">
                                    An engineer and entrepreneur driven by the belief that
                                    practical ideas can become meaningful solutions. Through
                                    CHARMTEQ, he brings together industrial fabrication,
                                    heavy machinery manufacturing, agricultural innovation
                                    and smart engineering systems to address real challenges
                                    across Africa.
                                </p>

                                <a
                                    href="#journey"
                                    className="mt-9 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.18em] text-[#9eba8e] transition-colors hover:text-[#7dd25f]"
                                >
                                    DISCOVER THE JOURNEY
                                    <span className="text-lg">↗</span>
                                </a>
                            </Reveal>
                        </div>

                        <Reveal
                            delay={0.15}
                            className="relative mx-auto w-full max-w-[27rem]"
                        >
                            <div className="absolute -bottom-4 -left-4 hidden h-full w-full border border-[#9eba8e]/30 lg:block" />

                            <div className="relative aspect-[4/5] overflow-hidden bg-[#1a1d18]">
                                <Image
                                    src="/media/team/01_madakadze.jpg"
                                    alt="Eng. Chamunorwa Madakadze, Founder of CHARMTEQ Engineering"
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 90vw, 40vw"
                                    className="object-cover object-top"
                                />
                            </div>

                            <div className="absolute -bottom-7 right-0 bg-[#11140f] px-5 py-3">
                                <p className="text-[9px] font-semibold tracking-[0.2em] text-[#9eba8e]">
                                    FOUNDER & MANAGING DIRECTOR
                                </p>
                            </div>
                        </Reveal>

                    </div>
                </section>


                {/* FOUNDER'S JOURNEY */}
                <section
                    id="journey"
                    className="border-b border-white/8"
                >
                    <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">

                        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

                            <Reveal>
                                <p className="mb-5 text-[10px] font-semibold tracking-[0.22em] text-[#9eba8e]">
                                    THE STORY SO FAR
                                </p>

                                <h2 className="max-w-md text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                                    The Founder&apos;s Journey
                                </h2>

                                <p className="mt-5 max-w-xs text-sm leading-7 text-white/55">
                                    Curiosity long before the classroom.
                                </p>
                            </Reveal>

                            <Reveal delay={0.12}>
                                <div className="space-y-6 text-sm leading-7 text-white/55">
                                    <p>
                                        Every great journey begins with a question. For
                                        Chamunorwa Madakadze, curiosity about how things
                                        work developed into a passion for engineering,
                                        invention and creating practical solutions.
                                    </p>

                                    <p>
                                        Over the years, that curiosity grew into a journey
                                        of learning, experimentation and entrepreneurship.
                                        From early interests in building and creating to
                                        international exposure and engineering ventures,
                                        the focus remained on turning ideas into something
                                        tangible.
                                    </p>

                                    <p>
                                        His journey reflects a belief that engineering
                                        should go beyond theory. It should address real
                                        challenges, improve everyday life and create
                                        opportunities for meaningful development.
                                    </p>

                                    <p className="pt-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#9eba8e]">
                                        A PRACTICAL MINDSET. A LIFELONG PASSION FOR INNOVATION.
                                    </p>
                                </div>
                            </Reveal>

                        </div>

                        {/* TIMELINE */}
                        <div className="mt-16 border-t border-white/[0.12]">
                            {journey.map((item, index) => (
                                <Reveal
                                    key={item.period}
                                    delay={index * 0.05}
                                    className="grid gap-4 border-b border-white/[0.1] py-7 sm:grid-cols-[0.55fr_1.45fr] sm:gap-12 lg:grid-cols-[0.55fr_1.45fr]"
                                >
                                    <p className="pt-1 text-[11px] font-medium text-[#9eba8e]">
                                        {item.period}
                                    </p>

                                    <div>
                                        <h3 className="text-base font-semibold tracking-tight">
                                            {item.title}
                                        </h3>

                                        <p className="mt-2 max-w-2xl text-xs leading-6 text-white/50">
                                            {item.description}
                                        </p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>

                    </div>
                </section>


                {/* INVENTIONS AND PROTOTYPES */}
                <section
                    id="inventions"
                    className="border-b border-white/[0.08]"
                >
                    <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">

                        <Reveal>
                            <p className="mb-5 text-[10px] font-semibold tracking-[0.22em] text-[#9eba8e]">
                                IDEAS INTO REALITY
                            </p>

                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                Inventions & Prototypes
                            </h2>

                            <p className="mt-4 text-sm text-white/50">
                                The same skills, applied to very different problems.
                            </p>
                        </Reveal>

                        <div className="mt-12 grid gap-px border border-white/[0.1] bg-white/[0.1] sm:grid-cols-2 xl:grid-cols-3">
                            {inventions.map((item, index) => (
                                <Reveal
                                    key={item.title}
                                    delay={(index % 3) * 0.06}
                                    className="group min-h-[175px] bg-[#11140f] p-6 transition-colors duration-300 hover:bg-[#181d15] sm:p-7"
                                >
                                    <p className="mb-7 text-[9px] font-medium tracking-[0.18em] text-[#9eba8e]/70">
                                        PROJECT / {String(index + 1).padStart(2, "0")}
                                    </p>

                                    <h3 className="max-w-xs text-sm font-semibold leading-snug transition-colors group-hover:text-[#9eba8e]">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-xs leading-6 text-white/45">
                                        {item.description}
                                    </p>
                                </Reveal>
                            ))}
                        </div>

                        <Reveal delay={0.15}>
                            <p className="mt-10 max-w-3xl text-xs leading-7 text-white/45">
                                These projects represent a consistent approach to
                                engineering: identifying challenges, exploring
                                possibilities, experimenting with mechanisms and
                                developing practical responses. Innovation is not
                                limited to one industry. It is the ability to apply
                                knowledge and creativity wherever a problem exists.
                            </p>
                        </Reveal>

                    </div>
                </section>


                {/* MESSAGE TO YOUNG INNOVATORS */}
                <section className="border-b border-white/[0.08]">
                    <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-28">

                        <Reveal className="border border-[#7dd25f]/60 px-7 py-10 sm:px-12 sm:py-14 lg:px-16">

                            <p className="mb-5 text-[10px] font-semibold tracking-[0.2em] text-[#9eba8e]">
                                A NOTE FROM THE FOUNDER
                            </p>

                            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                                A Message to Young
                                <span className="block">Innovators</span>
                            </h2>

                            <p className="mt-5 text-sm font-medium text-[#9eba8e]">
                                &quot;Dream. Create. Never give up.&quot;
                            </p>

                            <div className="mt-8 max-w-5xl space-y-5 text-xs leading-7 text-white/55">

                                <p>
                                    To every young person with an idea, a dream or a
                                    question that refuses to leave their mind: never
                                    underestimate what you can create. The journey
                                    towards innovation does not begin with having
                                    everything. It begins with curiosity, determination
                                    and the courage to take the first step.
                                </p>

                                <p>
                                    Do not be afraid to experiment, make mistakes and
                                    learn from them. Every challenge presents an
                                    opportunity to understand something new. Keep
                                    developing your skills, asking questions and
                                    exploring different ways to solve problems.
                                </p>

                                <p>
                                    Engineering and innovation are not simply about
                                    creating machines or developing technology. They
                                    are about improving lives, building opportunities
                                    and finding practical answers to the challenges
                                    around us.
                                </p>

                                <p className="font-medium text-white/85">
                                    I hope you keep asking better questions, building
                                    boldly, and never stop improving the world around
                                    you. Your ideas matter. Your creativity matters.
                                    And your contribution can make a difference.
                                </p>

                            </div>

                            <div className="mt-10 border-t border-white/[0.12] pt-7">
                                <h3 className="text-sm font-semibold">
                                    Engr. Chamunorwa Madakadze
                                </h3>

                                <p className="mt-2 text-[9px] font-medium tracking-[0.18em] text-[#9eba8e]">
                                    FOUNDER & MANAGING DIRECTOR · CHARMTEQ ENGINEERING
                                </p>
                            </div>

                        </Reveal>

                    </div>
                </section>


                {/* SIMON MUZENDA INNOVATION CENTRE */}
                <section
                    id="innovation-centre"
                    className="border-b border-white/[0.08]"
                >
                    <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">

                        <Reveal>
                            <p className="mb-5 text-[10px] font-semibold tracking-[0.22em] text-[#9eba8e]">
                                THE FUTURE OF AFRICAN INNOVATION
                            </p>

                            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                                Simon Muzenda
                                <span className="block">Innovation Centre</span>
                            </h2>

                            <p className="mt-4 text-sm text-[#9eba8e]">
                                A home for African innovation.
                            </p>
                        </Reveal>

                        <div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

                            <Reveal>
                                <div className="space-y-6 border-l border-[#7dd25f]/70 pl-6 text-xs leading-7 text-white/50">

                                    <p>
                                        The Simon Muzenda Innovation Centre represents
                                        a vision for a future where creativity,
                                        engineering and practical knowledge come
                                        together to address the challenges facing
                                        communities across Africa.
                                    </p>

                                    <p>
                                        It is a space envisioned to encourage
                                        experimentation, develop technical abilities
                                        and inspire the next generation of African
                                        inventors, engineers and innovators.
                                    </p>

                                    <p>
                                        Through practical learning, collaboration
                                        and the development of new ideas, innovation
                                        can become a powerful instrument for
                                        industrial growth and sustainable development.
                                    </p>

                                </div>
                            </Reveal>

                            <Reveal
                                delay={0.12}
                                className="flex items-center border-l border-white/[0.08] py-8 pl-7 sm:pl-12 lg:pl-16"
                            >
                                <h3 className="text-2xl font-bold leading-[1.7] tracking-tight sm:text-3xl lg:text-4xl">
                                    A mind that imagines.
                                    <span className="block text-[#9eba8e]">
                                        A hand that creates.
                                    </span>
                                    A nation that transforms.
                                </h3>
                            </Reveal>

                        </div>

                    </div>
                </section>

            </main>
        </>
    );
}
