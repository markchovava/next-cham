"use client"


interface Props {
    label: string;
    variant: string;
    large?: boolean
}

export default function ImagePlaceholder({
    label,
    variant,
    large = false
}: Props) {
    return (
        <div className={`image-placeholder ${variant} ${large ? "image-placeholder--large" : ""}`} role="img" aria-label={`${label} image placeholder`}>
            <div className="placeholder-grid" />
            <div className="placeholder-cross cross-one" /><div className="placeholder-cross cross-two" />
            <div className="placeholder-orbit" />
            <div className="placeholder-center">
                <span className="placeholder-index">
                    CHARMTEQ / VISUAL {variant.toUpperCase()}
                </span>
                <span className="placeholder-label">
                    {label}
                </span>
                <span className="placeholder-hint">
                    IMAGE PLACEHOLDER — REPLACE WITH PROJECT PHOTOGRAPHY
                </span>
            </div>
            <span className="placeholder-corner">
                CQ—{variant.slice(0, 2).toUpperCase()}
            </span>
        </div>
    );
}