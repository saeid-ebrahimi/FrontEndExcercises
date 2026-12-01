import {
  type MouseEventHandler,
  useCallback,
  useState,
} from "react";
import { getPosition } from "../get-pos";

export function useMousePosition() {
  const [{ x, y }, setPosition] = useState({
    x: 0,
    y: 0,
  });
  const updatePosition =
    useCallback<MouseEventHandler>(
      (event) => {
        const { x, y } = getPosition(event);
        setPosition({ x, y });
      },
      [setPosition],
    );
  return { x, y, onMouseMove: updatePosition };
}
