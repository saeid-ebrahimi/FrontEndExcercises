// props with children types

import { PropsWithChildren } from "react";
import "./style.css";

type TColors = "crimson" | "blue" | "brown" | "green";

// interface ICardProps { children: ReactNode, color?: TColors };
interface ICardProps { color?: TColors }

const Card = ({ children, color = "blue" }: PropsWithChildren<ICardProps>) => {
  return (
    <section className="m-4 card-container" style={{ color: color }}>
      {children}
    </section>
  );
};

export default Card;
