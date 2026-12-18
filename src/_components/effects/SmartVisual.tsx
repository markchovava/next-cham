"use client"


interface Props {
    type: string
    label: string
    code: string
}

export default function SmartVisual({
    type,
    label,
    code }: Props) {
    return (
        <div
            className={`fabrication-visual smart-visual smart-${type}`}
            role="img"
            aria-label={`${label} image placeholder`}>
            <div className="smart-scene">
                <div className="smart-panel">
                    <span className="smart-screen">
                        <i />
                        <i />
                        <i />
                        <b>CHARMTEQ</b>
                        <small>CONTROL INTERFACE</small>
                    </span>
                    <span className="smart-side" />
                    <span className="smart-base" />
                </div>
                <span className="smart-light light-a" />
                <span className="smart-light light-b" />
            </div>
            <div className="visual-caption"><span>
                CHARMTEQ / SMART SYSTEMS</span><strong>{label}</strong><small>IMAGE PLACEHOLDER · {code}</small></div><span className="visual-corner">ST—{type.slice(0, 2).toUpperCase()}</span>
        </div>)
}