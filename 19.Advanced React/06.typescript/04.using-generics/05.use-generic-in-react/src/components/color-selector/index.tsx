import { useContext } from "react";
import ColorSelect from "./color-select";
import ColorSwatch from "./color-swatch";
import { HexColor } from "../../reducer";
import { ColorContext } from "../../context";

// CSS styles for the container
const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "1rem",
};

// Prop types for the ColorPicker component

// The ColorPicker component allows users to choose and display a color
const ColorPicker = () => {
  const { hexColor, dispatch } = useContext(ColorContext);

  return (
    <div style={containerStyle}>
      <h3>Choose Color</h3>
      <ColorSelect
        hexColor={hexColor}
        onChange={e => dispatch({ type: "update-hex", payload: { hexColor: e.target.value as HexColor } })}
      />
      <ColorSwatch hexColor={hexColor} />
    </div>
  );
};

export default ColorPicker;
