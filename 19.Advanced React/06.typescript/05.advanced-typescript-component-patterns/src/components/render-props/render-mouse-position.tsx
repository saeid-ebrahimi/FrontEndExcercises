import "./style.css";
import { MouseEventHandler, ReactNode, useState } from "react";

type RenderMousePositionProps = { children: (props: { x: number, y: number }) => ReactNode };

export function RenderMousePosition({ children }: RenderMousePositionProps) {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const updatePosition: MouseEventHandler = (event) => {
        setPosition({ x: event.clientX, y: event.clientY })
    };

    return (
        <div className="relative-container" onMouseMove={updatePosition}>
            {children({ x: position.x, y: position.y })}
        </div>
    )
}