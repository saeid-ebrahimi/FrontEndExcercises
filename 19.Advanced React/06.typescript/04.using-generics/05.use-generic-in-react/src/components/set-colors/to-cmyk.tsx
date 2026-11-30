import convert from "color-convert"
import LabeledInput from "../common/labeled-input"; // Importing the LabeledInput component
import { useContext } from "react";
import { ColorContext } from "../../context";

const containerStyle: React.CSSProperties = {
  display: "grid",
  width: "100%",
  gridAutoFlow: "column",
  gap: "0.5rem",
};


const HexToCMYK = () => {
  const { hexColor } = useContext(ColorContext);

  // Convert the hexColor to CMYK format using color-convert library
  const color = convert.hex.cmyk(hexColor);
  const [c, m, y, k] = color;

  return (
    <section style={containerStyle}>
      {/* Display LabeledInput components for each CMYK component */}
      <LabeledInput label="C" type="number" value={c} />
      <LabeledInput label="M" type="number" value={m} />
      <LabeledInput label="Y" type="number" value={y} />
      <LabeledInput label="K" type="number" value={k} />
    </section>
  );
};

export default HexToCMYK;
