"use client"
import { APPDATA } from "@/_data/APPDATA";



export default function ContactVisual() {
    const video = APPDATA.contactVideo

    return (
        <div
            className="fabrication-visual contact-visual visual-site relative isolate overflow-hidden"
            role="img"
            aria-label="CHARMTEQ engineering site operations"
        >
            {/* Background video */}
            <video
                className="absolute inset-0 z-0 h-full w-full object-cover"
                src={video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
            />

            {/* Dark overlay above video */}
            <div className="pointer-events-none absolute inset-0 z-[1] bg-black/60" />

            {/* Visual decorations */}
            <div className="visual-grid relative z-10" />
            <div className="visual-frame relative z-10" />
            <div className="visual-frame frame-b relative z-10" />
            <div className="visual-beam relative z-10" />
            <div className="visual-glow relative z-10" />

            {/* Text content */}
            <div className="visual-caption relative z-10">
                <span>CHARMTEQ / FIELD OPERATIONS</span>

                <strong>Engineering on site.</strong>

                <small>
                    ENGINEERING · INSTALLATION · COMMISSIONING
                </small>
            </div>

            {/* Corner label */}
            <span className="visual-corner relative z-10">
                CQ—SITE
            </span>

            {/* Location label */}
            <span className="contact-visual-tag relative z-10">
                2 Park Road · Bulawayo
            </span>
        </div>
    );
}