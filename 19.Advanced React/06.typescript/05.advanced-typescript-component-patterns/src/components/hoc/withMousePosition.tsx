import { MouseEventHandler, useCallback, useState, type ComponentType } from "react"
import { type DisplayMouseMoveProps } from "./display-mouse-move";
import { getPosition } from "../get-pos";

export const withMousePosition = <T extends {},>(Component: ComponentType<DisplayMouseMoveProps>) =>
    (props: Omit<T, keyof DisplayMouseMoveProps>) => {
        const [position, setPosition] = useState({ x: 0, y: 0 });
        const updatePosition = useCallback<MouseEventHandler>((event) => {
            const { x, y } = getPosition(event);
            setPosition({ x, y })
        }, [setPosition]);

        return <Component {...props} x={position.x} y={position.y} onMouseMove={updatePosition} />
    };