import "./style.css"
import { useMousePosition } from "./useMousePosition"

export function DisplayMousePosition() {
    const { x, y, onMouseMove } = useMousePosition();
    return (
        <div className="relative-container" onMouseMove={onMouseMove}>
            <section className="absolute-section">
                <p className="paragraph">
                    <span className="bold-span">X</span>: {x}
                </p>
                <p className="paragraph">
                    <span className="bold-span">Y</span>: {y}
                </p>
            </section>
        </div>
    )
}
