import { FC } from "react";

interface RowsProps {
  // both types are valid
  // renderRow: (index: number) => React.ReactNode;
  renderRow: FC<number>;
}

const Rows = (props: RowsProps) => {
  return <div>{[0, 1, 2].map(props.renderRow)}</div>;
};

export default Rows;
