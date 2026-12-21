export default function ProjectVisual({
    type,
    label,
    code,
}: {
    type: string;
    label: string;
    code: string;
}) {
    return (
        <div
            className={`fabrication-visual agri-visual visual-${type}`}
            role="img"
            aria-label={`${label} image placeholder`}
        >
            <div className="visual-grid" />
            <div className="visual-frame frame-a" />
            <div className="visual-frame frame-b" />
            <div className="visual-beam" />
            <div className="visual-glow" />
            <div className="visual-caption">
                <span>CHARMTEQ / PROJECT VISUAL</span>
                <strong>{label}</strong>
                <small>PHOTOGRAPH PLACEHOLDER · {code}</small>
            </div>
            <span className="visual-corner">
                CQ—{type.slice(0, 2).toUpperCase()}
            </span>
        </div>
    );
}