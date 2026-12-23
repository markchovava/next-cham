
"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import {
    HiXMark,
    HiChevronLeft,
    HiChevronRight,
    HiArrowUpRight,
} from "react-icons/hi2"

import Reveal from "../effects/Reveal"

export const GALLERYDATA = [
    "/media/images/01.jpeg",
    "/media/images/02.jpeg",
    "/media/images/03.jpeg",
    "/media/images/04.jpeg",
    "/media/images/05.jpeg",
    "/media/images/06.jpeg",
    "/media/images/07.jpeg",
    "/media/images/08.jpeg",
    "/media/images/09.jpeg",
    "/media/images/10.jpeg",
    "/media/images/11.jpeg",
    "/media/images/12.jpeg",
    "/media/images/13.jpeg",
    "/media/images/14.jpeg",
    "/media/images/15.jpeg",
    "/media/images/16.jpeg",
]

export default function GalleryListSection() {
    const [activeImage, setActiveImage] = useState<number | null>(null)

    const nextImage = () => {
        if (activeImage === null) return
        setActiveImage((activeImage + 1) % GALLERYDATA.length)
    }

    const prevImage = () => {
        if (activeImage === null) return
        setActiveImage(
            (activeImage - 1 + GALLERYDATA.length) % GALLERYDATA.length
        )
    }

    return (
        <main className="w-full">

            {/* HERO SECTION */}
            <section className="news-hero fab-wrap">
                <div className="fab-breadcrumb">
                    <a href="/">HOME</a>
                    <span>/</span>
                    <span>GALLERIES</span>
                </div>

                <Reveal>
                    <p className="fab-eyebrow"><i /> GALLERY</p>
                    <h1>Gallery & Media<span>.</span></h1>
                </Reveal>

                <Reveal delay={0.1}>
                    <p className="news-intro">
                        The latest events, and media from CHARMTEQ Engineering.
                    </p>
                </Reveal>
            </section>


            {/* MASONRY GALLERY */}
            <section className="px-5 pb-24 md:px-10 lg:px-16">

                <div className="mx-auto max-w-[1600px]">

                    <div className="columns-2 gap-3 space-y-3 md:columns-3 md:gap-5 md:space-y-5 lg:columns-4">

                        {GALLERYDATA.map((image, index) => (

                            <motion.button
                                key={image}
                                type="button"
                                onClick={() => setActiveImage(index)}
                                initial={{
                                    opacity: 0,
                                    y: 30,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{
                                    once: true,
                                    amount: 0.1,
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: (index % 4) * 0.08,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="group relative mb-3 block w-full break-inside-avoid overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 md:mb-5"
                            >

                                {/* IMAGE */}
                                <img
                                    src={image}
                                    alt={`Gallery image ${index + 1}`}
                                    loading="lazy"
                                    className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                />

                                {/* HOVER OVERLAY */}
                                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" />

                                {/* IMAGE DETAILS */}
                                <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:p-5">

                                    <span className="text-xs font-semibold uppercase tracking-widest text-white">
                                        Image {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black">

                                        <HiArrowUpRight size={18} />

                                    </span>

                                </div>

                            </motion.button>

                        ))}

                    </div>

                </div>

            </section>


            {/* LIGHTBOX */}
            <AnimatePresence>

                {activeImage !== null && (

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-100 flex items-center justify-center bg-black/95 p-4 md:p-10"
                        onClick={() => setActiveImage(null)}
                    >

                        {/* CLOSE */}
                        <button
                            type="button"
                            onClick={() => setActiveImage(null)}
                            aria-label="Close gallery"
                            className="absolute right-5 top-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                        >
                            <HiXMark size={24} />
                        </button>


                        {/* PREVIOUS */}
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation()
                                prevImage()
                            }}
                            aria-label="Previous image"
                            className="absolute left-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:left-8"
                        >
                            <HiChevronLeft size={26} />
                        </button>


                        {/* ACTIVE IMAGE */}
                        <AnimatePresence mode="wait">

                            <motion.div
                                key={activeImage}
                                initial={{
                                    opacity: 0,
                                    scale: 0.95,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                }}
                                exit={{
                                    opacity: 0,
                                    scale: 0.95,
                                }}
                                transition={{
                                    duration: 0.3,
                                }}
                                className="flex h-full w-full items-center justify-center"
                                onClick={(e) => e.stopPropagation()}
                            >

                                <img
                                    src={GALLERYDATA[activeImage]}
                                    alt={`Gallery image ${activeImage + 1}`}
                                    className="max-h-[85vh] max-w-full object-contain"
                                />

                            </motion.div>

                        </AnimatePresence>


                        {/* NEXT */}
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation()
                                nextImage()
                            }}
                            aria-label="Next image"
                            className="absolute right-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-8"
                        >
                            <HiChevronRight size={26} />
                        </button>


                        {/* IMAGE COUNTER */}
                        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs font-semibold tracking-widest text-white/60">

                            {String(activeImage + 1).padStart(2, "0")}
                            {" / "}
                            {String(GALLERYDATA.length).padStart(2, "0")}

                        </div>

                    </motion.div>

                )}

            </AnimatePresence>

        </main>
    )
}
